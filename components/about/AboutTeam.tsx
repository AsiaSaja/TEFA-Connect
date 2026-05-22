"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image"

const teamMembers = [
  {
    name: "Founder / CEO",
    role: "Strategic Leadership",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDF_mRlOsaPM_MIPkN6rZMzG-jtjtHDslnjAdh20kx8HPpPILbELXMjus4HBPBm4MMQKa88PuOmARsV6Nsw2NGmnyC7debBrSz-_foGs9j_eY4EQXiNMbAGSKrO1DA3db8TJYP04fceoEpTB9E4uORkOhIllKC5rCNarRLY8DsamxXg6gt-JZUz1cBaF1eDGhSnSe6BMGItToAlGpjP2Y9svCENEyPVa1HWm0lJ1In92Dqy_Licmt00bHRWRntF0JDHs7PrFvG0n4k",
  },
  {
    name: "Technology Lead",
    role: "Platform Engineering",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCZVesV0AbEjwzZ2W_HjAWzF-mdYD11MEVZsbDnXKIxgre6Q7ZIp5e7vu-R8l2n1gK_vq3IgwUCtEZQSm0Lacbahl95LJnZz2HkMKs10mITe1rHAZiRpciGP6Orje5ra1Rwiun91KWoKcN6u3adbfQTGGjVi9T04_2X2lqucPfy_q2ghys1p7AZ-0ovRtMn60fC0lmKIy90_cKNsjKXlHCWhc1FDykSo0be-8btNOL55z5e_sVupFcjiir7jiXnVAOFmrgzNb8LPVk",
  },
  {
    name: "Training Lead",
    role: "Competency Dev",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB-x3bjS9J-Z60nwXcfOauEpkdbOdG4CLlSrxyYLAm4_aGDWI1I_G3cfZV1crWNiamDGL8a5RsY-5GF-7li36oSaN4B9eRSha8-3JXCl0RyXQnERsJpjgD3mfeujkr5BDhHt4IWDkVwEf_qRgOYJNuGBwKpvmoIPKSjTgqFperdt4jOhDpTJ5lPOaOYYiw7DbOQct-RIXRO_HC_tXHVSxLiWEghx9MtJvNkupIyVu-AzuoOLePtobZtLNVuHmoPMZQ1MD0DAvQSXY8",
  },
  {
    name: "TEFA Consultant",
    role: "Vocational Strategy",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDMXFcWl8Qf1sf76g7RuY66GWhrslQYbtj2_ov4lmWGxCVEa_Ec9v-sRN_JOMs3EGOnWjLXlx75KpDWHCECRNxy8p70muPbrEihTcHZEtNLu2oATinWsdcnXrgBMlCGmaEM8pvf_lFIE4d2tiSV_m3XaBNdaRO0L7IOJqCy-JTx4ZD1KKBdQlMo_0KVzh72f-odKhXKGp6psg0D5e9nU7XhvNZoqukykUDP7hUB7YW1CESrDuNaTkDhYWaeTqlDQMLYCZbxoWbdkKs",
  },
  {
    name: "Partnership",
    role: "Industry Relations",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAMBZEveBfwssI4plS5DVRRKN4hQNWEHNkL6NGTwhKnCC1FVM_Pjnlz0Kw_Hud_ofcX2D-iS343hR361miibuDHucC226bRgbWG3-9occt4v7n1qwlQl1hG0K0Jzp6oDOvR6upoSV_3gVMUj_JiRQkNtJ6akkxlsrYbHs8G5R7TeP7C0OkAISNlTP7ECtg7rxSJP1ifjB3v6akXs2qlwRqFAZJqyAxSxAqpfQgXjV01sAbYAID1Ge-TFmvkrdq_t3m2Z3nZ0OpErTo",
  },
];

export default function AboutTeam() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
        <div
          className={`text-center mb-14 transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
            Tim Ahli Kami
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Profesional berpengalaman di balik ekosistem TEFA Connect.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
          {teamMembers.map((member, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl overflow-hidden border border-outline-variant hover:shadow-lg transition-all duration-500 text-center p-5 md:p-6 group ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${(i + 1) * 100}ms` }}
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-surface-container mx-auto mb-5 overflow-hidden border-4 border-secondary/10 group-hover:border-secondary transition-all duration-300 group-hover:shadow-md">
                <Image
                  alt={member.name}
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                  src={member.image}
                />
              </div>
              <h4 className="font-headline-md text-[1.1rem] md:text-headline-md text-primary mb-1 leading-tight">
                {member.name}
              </h4>
              <p className="text-caption text-secondary font-bold uppercase tracking-tight">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
