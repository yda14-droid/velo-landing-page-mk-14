import Image from 'next/image'
import { Star, Quote } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const testimonials = [
  {
    quote:
      'Velo brought my kirana store online without any tech headache. I am now getting 40 more orders a day from customers two streets away who never knew I existed.',
    name: 'Rajesh Sharma',
    role: 'Owner, Sharma Kirana Store',
    img: '/avatars/grocery-owner.png',
  },
  {
    quote:
      'The real-time inventory feature is a game changer. Customers see exactly what we have in stock, so there are far fewer cancellations and the WhatsApp orders just flow in.',
    name: 'Dr. Ananya Rao',
    role: 'Owner, GreenLeaf Pharmacy',
    img: '/avatars/pharmacy-owner.png',
  },
  {
    quote:
      'Scheduled deliveries doubled my morning bread sales. People now subscribe to fresh loaves every day and I plan my baking around real demand.',
    name: 'Anand Iyer',
    role: 'Owner, Anand Bakery',
    img: '/avatars/bakery-owner.png',
  },
  {
    quote:
      'I get groceries, medicine and veggies from shops in my own colony in under 15 minutes. It feels good knowing my money supports neighborhood businesses.',
    name: 'Priya Menon',
    role: 'Velo customer, Koramangala',
    img: '/avatars/customer.png',
  },
]

export function Testimonials() {
  return (
    <section className="bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Loved Locally"
          title="Trusted by vendors and customers alike"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-lg"
            >
              <Quote className="size-7 text-primary/30" />
              <blockquote className="mt-3 flex-1 text-pretty text-[15px] leading-relaxed text-foreground">
                {t.quote}
              </blockquote>
              <div className="mt-4 flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <figcaption className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                <Image
                  src={t.img}
                  alt={t.name}
                  width={44}
                  height={44}
                  className="size-11 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-bold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
