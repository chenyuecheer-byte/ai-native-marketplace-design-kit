"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ImagePlus,
  Leaf,
  MapPin,
  PackageCheck,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
  WalletCards,
} from "lucide-react";
import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ProductArt } from "@/components/product/product-art";
import { useMarketplace } from "@/components/providers/marketplace-provider";
import { Badge, ConditionBadge } from "@/components/ui/badge";
import { Button, buttonClass } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input, Textarea } from "@/components/ui/input";
import { formatPrice } from "@/lib/data";
import { cn } from "@/lib/cn";
import type { Category, Condition, Product } from "@/lib/types";

const steps = [
  { number: 1, label: "Details", hint: "What are you selling?" },
  { number: 2, label: "Price", hint: "Set terms that feel fair" },
  { number: 3, label: "Review", hint: "Check before publishing" },
];

const sellCategories: Category[] = ["Electronics", "Furniture", "Home", "Fashion", "Books", "Kitchen", "Audio"];
const conditions: Array<{ value: Condition; label: string; description: string }> = [
  { value: "Like new", label: "Like new", description: "Barely used, no visible flaws" },
  { value: "Good", label: "Good", description: "Light signs of use, works well" },
  { value: "Well used", label: "Well used", description: "Visible wear, still useful" },
];
const locations = ["Tiong Bahru", "Bedok", "Queenstown", "Yishun", "Katong", "Jurong East", "Serangoon", "Clementi", "Woodlands", "Bugis"];
const deliveryOptions = ["Meet-up", "SingPost", "Courier"];

const artByCategory: Record<Category, Product["art"]> = {
  Electronics: "camera",
  Furniture: "chair",
  Home: "vase",
  Fashion: "jacket",
  Books: "books",
  Kitchen: "coffee",
  Audio: "headphones",
};

const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
const MAX_PHOTO_EDGE = 1280;

function optimizeListingPhoto(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("The photo could not be read."));
    reader.onload = () => {
      const image = new window.Image();
      image.onerror = () => reject(new Error("The selected file is not a readable image."));
      image.onload = () => {
        const scale = Math.min(1, MAX_PHOTO_EDGE / Math.max(image.naturalWidth, image.naturalHeight));
        const width = Math.max(1, Math.round(image.naturalWidth * scale));
        const height = Math.max(1, Math.round(image.naturalHeight * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("This browser could not prepare the photo."));
          return;
        }
        context.fillStyle = "#F6F2E9";
        context.fillRect(0, 0, width, height);
        context.drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function SellFlow() {
  const { addListing, notify } = useMarketplace();
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("Electronics");
  const [condition, setCondition] = useState<Condition>("Like new");
  const [description, setDescription] = useState("");
  const [photoPreview, setPhotoPreview] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [preparingPhoto, setPreparingPhoto] = useState(false);
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("Tiong Bahru");
  const [delivery, setDelivery] = useState<string[]>(["Meet-up"]);
  const [negotiable, setNegotiable] = useState(true);
  const [attempted, setAttempted] = useState(false);
  const [published, setPublished] = useState<Product | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const titleValid = title.trim().length >= 8;
  const descriptionValid = description.trim().length >= 20;
  const detailsValid = titleValid && descriptionValid && Boolean(photoPreview);
  const priceNumber = Number(price);
  const priceValid = Number.isFinite(priceNumber) && priceNumber > 0 && Boolean(location) && delivery.length > 0;
  const formValid = detailsValid && priceValid;

  const previewProduct = useMemo<Product>(() => ({
    id: "preview",
    slug: "preview",
    title: title.trim() || "Your good thing",
    price: priceNumber > 0 ? priceNumber : 0,
    condition,
    category,
    location,
    distanceKm: 0,
    postedAt: "Just now",
    description,
    art: artByCategory[category],
    color: "#E7E1D2",
    accent: "#9C8A64",
    seller: {
      name: "You",
      initials: "YO",
      rating: 5,
      reviews: 0,
      joined: "New seller",
      responseTime: "Usually replies within a day",
      verified: false,
      tone: "#D7FF77",
    },
    likes: 0,
    negotiable,
    delivery,
    tags: [condition, category, delivery[0]].filter(Boolean),
    isFresh: true,
  }), [title, priceNumber, condition, category, location, description, negotiable, delivery]);

  const handlePhoto = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      notify("Choose an image file.", "error");
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      notify("Choose an image smaller than 10 MB.", "error");
      event.target.value = "";
      return;
    }
    setPreparingPhoto(true);
    try {
      const optimizedPhoto = await optimizeListingPhoto(file);
      setPhotoPreview(optimizedPhoto);
      setPhotoName(file.name);
      notify("Photo optimized and added to the listing preview.", "success");
    } catch {
      notify("This photo could not be prepared. Try a JPG, PNG or WebP image.", "error");
      event.target.value = "";
    } finally {
      setPreparingPhoto(false);
    }
  };

  const toggleDelivery = (option: string) => {
    setDelivery((current) => current.includes(option) ? current.filter((item) => item !== option) : [...current, option]);
  };

  const nextStep = () => {
    setAttempted(true);
    if (step === 1 && !detailsValid) {
      notify("Add a photo, a clear title and a description of at least 20 characters.", "error");
      return;
    }
    if (step === 2 && !priceValid) {
      notify("Add a valid price, pick-up location and at least one handover option.", "error");
      return;
    }
    setAttempted(false);
    setStep((current) => Math.min(current + 1, 3));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitListing = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    if (!formValid) {
      notify("A few details still need your attention.", "error");
      return;
    }
    const product = addListing({
      title,
      price: priceNumber,
      condition,
      category,
      location,
      description,
      delivery,
      negotiable,
      imageName: photoName,
      imageSrc: photoPreview,
      imageAlt: `Photo of ${title.trim()}`,
    });
    setPublished(product);
    notify("Your listing is now live in this local prototype.", "success");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetFlow = () => {
    setStep(1);
    setTitle("");
    setDescription("");
    setPhotoPreview("");
    setPhotoName("");
    setPreparingPhoto(false);
    setPrice("");
    setDelivery(["Meet-up"]);
    setNegotiable(true);
    setPublished(null);
    setAttempted(false);
  };

  if (published) {
    return (
      <section className="sell-success">
        <div className="container sell-success__inner">
          <div className="sell-success__visual">
            <span className="sell-success__ring sell-success__ring--one" aria-hidden="true" />
            <span className="sell-success__ring sell-success__ring--two" aria-hidden="true" />
            <ProductArt kind={published.art} title={published.title} color={published.color} accent={published.accent} large imageSrc={published.imageSrc} imageAlt={published.imageAlt} />
            <span className="sell-success__check"><Check size={26} aria-hidden="true" /></span>
          </div>
          <span className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Listed in this prototype</span>
          <h1>Your good thing is<br /><em>ready for its next story.</em></h1>
          <p>“{published.title}” is now visible at the top of Explore. Your listing is stored in this browser only.</p>
          <div className="sell-success__actions">
            <Link href={`/listing/${published.slug}`} className={buttonClass({ variant: "primary", size: "lg" })}>View listing <ArrowRight size={17} /></Link>
            <Button variant="secondary" size="lg" onClick={resetFlow}><Plus size={17} /> List another</Button>
          </div>
          <div className="sell-success__next">
            <div><CheckCircle2 size={18} /><span><strong>Next up</strong> Reply to chats and agree on a safe meeting spot.</span></div>
            <div><ShieldCheck size={18} /><span><strong>Stay safe</strong> Never share codes or pay before inspecting.</span></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="sell-page">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/"><ArrowLeft size={15} aria-hidden="true" /> Explore</Link>
          <span>/</span>
          <span aria-current="page">Create a listing</span>
        </nav>
        <header className="sell-header">
          <span className="eyebrow"><Leaf size={14} aria-hidden="true" /> Give it another chapter</span>
          <h1>Tell its next story.</h1>
          <p>Honest details make better matches. It usually takes less than three minutes.</p>
        </header>

        <form className="sell-layout" onSubmit={submitListing} noValidate>
          <div className="sell-form">
            <ol className="sell-steps" aria-label="Listing progress">
              {steps.map((item) => (
                <li key={item.number} className={cn(item.number === step && "is-current", item.number < step && "is-complete")}>
                  <button type="button" onClick={() => item.number < step && setStep(item.number)} disabled={item.number > step} aria-current={item.number === step ? "step" : undefined}>
                    <span>{item.number < step ? <Check size={15} /> : item.number}</span>
                    <div><strong>{item.label}</strong><small>{item.hint}</small></div>
                  </button>
                </li>
              ))}
            </ol>

            <div className="sell-step-panel">
              {step === 1 && (
                <section aria-labelledby="details-heading">
                  <div className="sell-step-panel__heading">
                    <span>Step 1 of 3</span>
                    <h2 id="details-heading">What are you selling?</h2>
                    <p>Lead with the details you would want to know as a buyer.</p>
                  </div>

                  <div className="photo-uploader">
                    <input ref={fileRef} id="listing-photo" type="file" accept="image/*" onChange={handlePhoto} className="sr-only" data-testid="photo-input" aria-label="Listing photo" />
                    {photoPreview ? (
                      <div className="photo-uploader__preview">
                        <Image src={photoPreview} alt="Selected listing" fill unoptimized sizes="(max-width: 760px) 100vw, 420px" />
                        <div>
                          <span>{photoName}</span>
                          <button type="button" onClick={() => { setPhotoPreview(""); setPhotoName(""); if (fileRef.current) fileRef.current.value = ""; }} aria-label="Remove photo"><Trash2 size={16} /></button>
                        </div>
                      </div>
                    ) : (
                      <button type="button" className="photo-uploader__empty" onClick={() => fileRef.current?.click()} disabled={preparingPhoto} aria-busy={preparingPhoto || undefined}>
                        <span><ImagePlus size={24} aria-hidden="true" /></span>
                        <strong>{preparingPhoto ? "Preparing photo…" : "Add a clear photo"}</strong>
                        <p>JPG, PNG or WebP. Use natural light and show any wear.</p>
                        <span className="photo-uploader__cta">{preparingPhoto ? "Optimizing locally" : "Choose photo"}</span>
                      </button>
                    )}
                    {attempted && !photoPreview && <p className="form-field__error">Add one photo so buyers can understand the item.</p>}
                  </div>

                  <div className="form-grid">
                    <FormField label="Listing title" htmlFor="listing-title" hint={`${title.length}/80 characters · Include brand and model`} error={attempted && !titleValid ? "Use at least 8 characters for a descriptive title." : undefined}>
                      <Input id="listing-title" name="title" value={title} onChange={(event) => setTitle(event.target.value.slice(0, 80))} placeholder="e.g. Olympus Mju II film camera" aria-invalid={attempted && !titleValid} aria-describedby={attempted && !titleValid ? "listing-title-error" : "listing-title-hint"} />
                    </FormField>

                    <FormField label="Category" htmlFor="listing-category">
                      <div className="select-wrap">
                        <select id="listing-category" name="category" value={category} onChange={(event) => setCategory(event.target.value as Category)}>
                          {sellCategories.map((item) => <option key={item} value={item}>{item}</option>)}
                        </select>
                        <ChevronDown size={16} aria-hidden="true" />
                      </div>
                    </FormField>
                  </div>

                  <fieldset className="condition-picker">
                    <legend>Condition</legend>
                    <div>
                      {conditions.map((item) => (
                        <button key={item.value} type="button" className={cn(condition === item.value && "is-active")} onClick={() => setCondition(item.value)} aria-pressed={condition === item.value}>
                          <span className="condition-picker__radio" aria-hidden="true" />
                          <strong>{item.label}</strong>
                          <small>{item.description}</small>
                          {condition === item.value && <Check size={16} className="condition-picker__check" aria-hidden="true" />}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <FormField label="Description" htmlFor="listing-description" hint={`${description.length}/500 characters · Mention age, flaws, what’s included`} error={attempted && !descriptionValid ? "Write at least 20 characters so buyers know what to expect." : undefined}>
                    <Textarea id="listing-description" name="description" value={description} onChange={(event) => setDescription(event.target.value.slice(0, 500))} placeholder="Share the story, condition, what's included and why you're letting it go…" rows={5} aria-invalid={attempted && !descriptionValid} aria-describedby={attempted && !descriptionValid ? "listing-description-error" : "listing-description-hint"} />
                  </FormField>
                </section>
              )}

              {step === 2 && (
                <section aria-labelledby="price-heading">
                  <div className="sell-step-panel__heading">
                    <span>Step 2 of 3</span>
                    <h2 id="price-heading">Set a fair exchange.</h2>
                    <p>Price transparently and make collection easy to understand.</p>
                  </div>

                  <FormField label="Asking price" htmlFor="listing-price" hint="Check similar listings before deciding. Leave room for negotiation if you are open to offers." error={attempted && priceNumber <= 0 ? "Enter a price above S$0." : undefined}>
                    <div className="price-input-wrap">
                      <span>S$</span>
                      <Input id="listing-price" name="price" type="number" inputMode="decimal" min="1" step="1" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="0" aria-invalid={attempted && priceNumber <= 0} aria-describedby={attempted && priceNumber <= 0 ? "listing-price-error" : "listing-price-hint"} />
                      <small>SGD</small>
                    </div>
                  </FormField>

                  <label className="toggle-row" htmlFor="negotiable">
                    <span><strong>Open to offers</strong><small>Buyers can suggest a fair price in chat.</small></span>
                    <input id="negotiable" type="checkbox" checked={negotiable} onChange={(event) => setNegotiable(event.target.checked)} />
                    <span className="toggle-row__track" aria-hidden="true"><span /></span>
                  </label>

                  <FormField label="Collection area" htmlFor="listing-location" hint="Use a general neighbourhood, not your exact address.">
                    <div className="select-wrap">
                      <select id="listing-location" name="location" value={location} onChange={(event) => setLocation(event.target.value)}>
                        {locations.map((item) => <option key={item} value={item}>{item}</option>)}
                      </select>
                      <ChevronDown size={16} aria-hidden="true" />
                    </div>
                  </FormField>

                  <fieldset className="delivery-picker">
                    <legend>Handover options</legend>
                    <p>How can the buyer get the item?</p>
                    <div>
                      {deliveryOptions.map((option) => (
                        <label key={option} className={cn(delivery.includes(option) && "is-selected")}>
                          <input type="checkbox" checked={delivery.includes(option)} onChange={() => toggleDelivery(option)} />
                          <span className="delivery-picker__icon">
                            {option === "Meet-up" ? <MapPin size={18} /> : option === "SingPost" ? <PackageCheck size={18} /> : <WalletCards size={18} />}
                          </span>
                          <span><strong>{option}</strong><small>{option === "Meet-up" ? "Arrange a public spot" : option === "SingPost" ? "Tracked local post" : "Door-to-door"}</small></span>
                          <span className="delivery-picker__check" aria-hidden="true">{delivery.includes(option) && <Check size={14} />}</span>
                        </label>
                      ))}
                    </div>
                    {attempted && delivery.length === 0 && <p className="form-field__error">Choose at least one handover option.</p>}
                  </fieldset>
                </section>
              )}

              {step === 3 && (
                <section aria-labelledby="review-heading">
                  <div className="sell-step-panel__heading">
                    <span>Step 3 of 3</span>
                    <h2 id="review-heading">One last look.</h2>
                    <p>Clear listings build trust. Check the preview and publish when it feels right.</p>
                  </div>
                  <div className="review-list">
                    <div><span>Title</span><strong>{title}</strong><button type="button" onClick={() => setStep(1)}>Edit</button></div>
                    <div><span>Condition</span><strong>{condition}</strong><button type="button" onClick={() => setStep(1)}>Edit</button></div>
                    <div><span>Price</span><strong>{formatPrice(priceNumber)}</strong><button type="button" onClick={() => setStep(2)}>Edit</button></div>
                    <div><span>Location</span><strong>{location}</strong><button type="button" onClick={() => setStep(2)}>Edit</button></div>
                    <div><span>Handover</span><strong>{delivery.join(", ")}</strong><button type="button" onClick={() => setStep(2)}>Edit</button></div>
                  </div>
                  <div className="review-checklist">
                    <p><CheckCircle2 size={17} /> Photo added</p>
                    <p><CheckCircle2 size={17} /> Condition described</p>
                    <p><CheckCircle2 size={17} /> Price and handover set</p>
                  </div>
                  <label className="publish-consent">
                    <input type="checkbox" defaultChecked />
                    <span>I confirm these details are accurate and I have the right to sell this item.</span>
                  </label>
                </section>
              )}
            </div>

            <div className="sell-form__actions">
              {step > 1 ? (
                <Button type="button" variant="ghost" onClick={() => { setAttempted(false); setStep((current) => current - 1); }}>
                  <ArrowLeft size={17} /> Back
                </Button>
              ) : <span />}
              {step < 3 ? (
                <Button key="continue-step" type="button" variant="primary" size="lg" onClick={nextStep} disabled={step === 1 ? !detailsValid : !priceValid}>
                  Continue <ArrowRight size={17} />
                </Button>
              ) : (
                <Button key="publish-step" type="submit" variant="accent" size="lg" disabled={!formValid}>
                  Publish listing <Sparkles size={17} />
                </Button>
              )}
            </div>
            <p className="sell-form__footnote"><ShieldCheck size={14} /> Your listing is saved locally for this portfolio demo. No payment or account is required.</p>
          </div>

          <aside className="sell-preview" aria-label="Listing preview">
            <div className="sell-preview__label"><span>Live preview</span><span>Buyer view</span></div>
            <div className="sell-preview__card">
              <div className="sell-preview__visual" style={{ backgroundColor: previewProduct.color }}>
                {photoPreview ? (
                  <Image src={photoPreview} alt="Listing preview" fill unoptimized sizes="(max-width: 900px) 100vw, 420px" />
                ) : (
                  <ProductArt kind={previewProduct.art} title={previewProduct.title} color={previewProduct.color} accent={previewProduct.accent} />
                )}
                <div className="sell-preview__badges">
                  <ConditionBadge condition={condition} />
                  <Badge tone="accent">Just in</Badge>
                </div>
              </div>
              <div className="sell-preview__body">
                <span>{category} · {location}</span>
                <h3>{previewProduct.title}</h3>
                <div><strong>{priceNumber > 0 ? formatPrice(priceNumber) : "S$—"}</strong>{negotiable && <small>Negotiable</small>}</div>
                <p>{description || "Your description will appear here, helping buyers understand the item and its story."}</p>
                <div className="sell-preview__seller">
                  <span className="avatar avatar--sm" style={{ background: "#D7FF77" }}>YO</span>
                  <div><strong>You</strong><span>New seller</span></div>
                </div>
              </div>
            </div>
            <div className="sell-preview__tip">
              <Camera size={18} aria-hidden="true" />
              <p><strong>Photo tip</strong> Place the item near a window and take one honest close-up of any wear.</p>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
