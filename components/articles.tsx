
"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "../style/article.css";

const articles = [
  {
    title: "The simplest example is kafka + golang",
    description:
      "This article presents a simple way to implement a micro-service architecture using Kafka, Golang and Docker.",
    slug: "kafka-golang",
    category: "Backend Development",
    visual: "kafka",
  },
  {
    title: "Building modern interfaces with Next.js",
    description:
      "Exploring modern approaches to building accessible, scalable and engaging web interfaces.",
    slug: "modern-interfaces-nextjs",
    category: "Frontend Development",
    visual: "nextjs",
  },
  {
    title: "Writing clean and maintainable code",
    description:
      "Understanding the principles and practices behind writing better, cleaner and more maintainable code.",
    slug: "clean-maintainable-code",
    category: "Software Engineering",
    visual: "clean-code",
  },
];

export default function Articles() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section id="articles" className="articles-section">

      <div className="articles-carousel">

        <Swiper
          modules={[EffectCoverflow]}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          centeredSlides
          slidesPerView="auto"
          spaceBetween={20}
          loop
          speed={700}
          grabCursor
          effect="coverflow"
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 0,
            modifier: 1,
            slideShadows: false,
          }}
          className="articles-swiper"
        >
          {articles.map((article) => (
            <SwiperSlide key={article.slug}>
              <article className="article-card">

                <div
                  className={`article-visual article-visual-${article.visual}`}
                >
                  <div className="article-visual-shape" />

                  <span className="article-visual-label">
                    {article.category}
                  </span>
                </div>

                <div className="article-content">

                  <span className="article-eyebrow">
                    Featured article
                  </span>

                  <h3>{article.title}</h3>

                  <p>{article.description}</p>

                  <Link
                    href={`/articles/${article.slug}`}
                    className="article-link"
                  >
                    <span>Read more</span>

                    <span className="article-link-icon">
                      <ArrowRight size={16} />
                    </span>
                  </Link>

                </div>

              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="Previous article"
          className="article-navigation article-navigation-prev"
        >
          <ArrowLeft size={18} />
        </button>

        <button
          onClick={() => swiperRef.current?.slideNext()}
          aria-label="Next article"
          className="article-navigation article-navigation-next"
        >
          <ArrowRight size={18} />
        </button>

      </div>
    </section>
  );
}
