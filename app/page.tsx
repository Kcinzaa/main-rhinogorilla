"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, BadgeCheck, LogIn, Sparkles } from "lucide-react";
import {
  getPortalLineProfile,
  openPortalTarget,
  type PortalLineProfile,
} from "@/lib/liff";

const backgroundImages = [
  "/images/showcase/gorilla-front.jpg",
  "/images/showcase/rhino-camp.jpg",
  "/images/showcase/gorilla-room.jpg",
  "/images/showcase/rhino-tent.jpg",
  "/images/showcase/gorilla-space.jpg",
  "/images/showcase/rhino-resort.png",
];

const brands = [
  {
    key: "gorilla",
    name: "Gorilla Resort",
    label: "Nature Stay & Private Retreat",
    description:
      "ห้องพักรีสอร์ท โซนพักผ่อน และระบบจองของ Gorilla Resort",
    logo: "/images/brands/gorilla.jpg",
    cover: "/images/showcase/gorilla-front.jpg",
    url:
      process.env.NEXT_PUBLIC_GORILLA_URL ||
      "https://gorilla-resort.vercel.app",
    actionClass: "",
  },
  {
    key: "rhino",
    name: "Rhino Camping",
    label: "Glamping & Nature Resort",
    description:
      "จองแคมป์ ห้องกระโจม แพ็กเกจบุฟเฟต์ และจัดการรายการ Rhino Camp",
    logo: "/images/brands/rhino.jpg",
    cover: "/images/showcase/rhino-camp.jpg",
    url:
      process.env.NEXT_PUBLIC_RHINO_URL ||
      "https://rhino-camp.vercel.app/booking",
    actionClass: "orange",
  },
];

export default function PortalPage() {
  const [profile, setProfile] = useState<PortalLineProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const doubledImages = useMemo(
    () => [...backgroundImages, ...backgroundImages],
    []
  );

  useEffect(() => {
    let active = true;

    getPortalLineProfile()
      .then((nextProfile) => {
        if (!active) return;
        setProfile(nextProfile);
      })
      .catch((error) => {
        if (!active) return;
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "LINE Login ไม่สำเร็จ กรุณาเปิดผ่าน LIFF อีกครั้ง"
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <main className="loading-cover">
        <div>
          <div className="loader" />
          <p style={{ color: "rgba(255,255,255,0.72)", fontWeight: 900 }}>
            กำลังเข้าสู่ระบบ LINE
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="portal-shell">
      <div className="photo-stage" aria-hidden="true">
        <div className="photo-rail">
          {doubledImages.map((src, index) => (
            <div className="photo-card" key={`a-${src}-${index}`}>
              <Image src={src} alt="" width={840} height={520} priority={index < 3} />
            </div>
          ))}
        </div>
        <div className="photo-rail reverse">
          {[...doubledImages].reverse().map((src, index) => (
            <div className="photo-card" key={`b-${src}-${index}`}>
              <Image src={src} alt="" width={840} height={520} />
            </div>
          ))}
        </div>
        <div className="photo-rail">
          {doubledImages.map((src, index) => (
            <div className="photo-card" key={`c-${src}-${index}`}>
              <Image src={src} alt="" width={840} height={520} />
            </div>
          ))}
        </div>
      </div>

      <div className="portal-shade" />

      <div className="content">
        <section className="hero">
          <header className="topbar">
            <div className="portal-mark">
              <div className="logo-stack">
                <Image
                  src="/images/brands/gorilla.jpg"
                  alt="Gorilla Resort"
                  width={96}
                  height={96}
                />
                <Image
                  src="/images/brands/rhino.jpg"
                  alt="Rhino Camping"
                  width={96}
                  height={96}
                />
              </div>
              <div>
                <h2 className="portal-title">Gorilla / Rhino</h2>
                <p className="portal-subtitle">LINE Portal</p>
              </div>
            </div>

            <div className="profile-pill">
              {profile?.pictureUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profile.pictureUrl}
                  alt={profile.displayName}
                />
              ) : (
                <div className="profile-fallback">
                  <LogIn size={19} />
                </div>
              )}
              <div>
                <p className="profile-name">{profile?.displayName || "LINE User"}</p>
                <p className="profile-role">
                  {profile?.isAdmin ? "Admin Mode" : "Customer Mode"}
                </p>
              </div>
            </div>
          </header>

          <div className="headline">
            <div className="eyebrow">
              <Sparkles size={16} />
              Choose your stay
            </div>
            <h1>
              เลือกปลายทาง
              <br />
              สำหรับการจองของคุณ
            </h1>
            <p>
              เข้าสู่ระบบด้วย LINE ครั้งเดียว แล้วเลือกไปยัง Gorilla Resort หรือ
              Rhino Camping ได้จากหน้ากลางนี้ โดยยังคงประสบการณ์ใช้งานใน LINE
              LIFF ให้ต่อเนื่องที่สุด
            </p>
            {errorMessage && (
              <p style={{ color: "#fed7aa" }}>{errorMessage}</p>
            )}
          </div>

          <div className="brand-grid">
            {brands.map((brand) => (
              <article
                className="brand-card"
                key={brand.key}
                style={
                  {
                    "--cover": `url(${brand.cover})`,
                  } as CSSProperties
                }
              >
                <div className="brand-content">
                  <div className="brand-head">
                    <Image
                      className="brand-logo"
                      src={brand.logo}
                      alt={brand.name}
                      width={128}
                      height={128}
                    />
                    <span className="status">พร้อมใช้งาน</span>
                  </div>

                  <div>
                    <p className="portal-subtitle">{brand.label}</p>
                    <h2 className="brand-name">{brand.name}</h2>
                    <p className="brand-desc">{brand.description}</p>
                    <button
                      type="button"
                      className={`brand-action ${brand.actionClass}`}
                      onClick={() => openPortalTarget(brand.url)}
                    >
                      เข้าใช้งาน
                      <ArrowUpRight size={18} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <footer className="info-card">
            <span>
              <strong>LIFF Session:</strong> หน้านี้ใช้ LINE LIFF สำหรับยืนยันตัวตนก่อนเลือกปลายทาง
              ปลายทางควรตั้งค่า LIFF/LINE Login channel เดียวกันเพื่อให้เข้าแล้วไม่ต้องล็อกอินซ้ำ
            </span>

            {profile?.isAdmin && (
              <span className="admin-chip">
                <BadgeCheck size={16} />
                Admin LINE ID
              </span>
            )}
          </footer>
        </section>
      </div>
    </main>
  );
}
