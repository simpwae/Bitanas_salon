"use client";

import { useState } from "react";
import { BRANCHES, type BranchName } from "@/data/branches";
import { SERVICE_MENU, type Category, type Rate } from "@/data/service-menu";
import { fmt } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import styles from "./ServiceMenu.module.css";

function formatRate(rate: Rate) {
  if (typeof rate === "number") return fmt(rate);
  if (typeof rate === "string") return rate;
  if ("from" in rate) return `From ${fmt(rate.from)}`;
  return `${fmt(rate[0])}–${rate[1].toLocaleString("en-PK")}`;
}

export function ServiceMenu() {
  const [branchName, setBranchName] = useState<BranchName>("Peshawar");
  const branch = BRANCHES[branchName];
  const categories: readonly Category[] = SERVICE_MENU[branchName];

  return (
    <section id="service-menu" className={styles.menu} aria-labelledby="service-menu-title">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2 id="service-menu-title">Salon services &amp; prices</h2>
          <fieldset className={styles.branches}>
            <legend>Choose a branch</legend>
            <div className={styles.branchOptions}>
              {Object.values(BRANCHES).map(({ name }) => (
                <label key={name} className={styles.branchOption}>
                  <input
                    type="radio"
                    name="service-menu-branch"
                    checked={branchName === name}
                    onChange={() => setBranchName(name)}
                  />
                  <span>{name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p>Confirm your service, price and availability with the branch before booking.</p>
        </div>
        <div className={styles.categories}>
          {categories.map(({ title, groups }) => (
            <details name="salon-services" className={styles.category} key={title}>
              <summary>
                {title}
                <span className={styles.indicator} aria-hidden="true" />
              </summary>
              <div className={styles.categoryBody}>
                {groups.map(({ title: groupTitle, services, note }) => (
                  <div key={groupTitle ?? title} className={styles.group}>
                    {groupTitle && <h3>{groupTitle}</h3>}
                    <dl className={styles.rates}>
                      {services.map(([service, rate]) => {
                        const price = formatRate(rate);
                        return (
                          <div key={`${service}-${price}`}>
                            <dt>{service}</dt>
                            <dd>{price}</dd>
                          </div>
                        );
                      })}
                    </dl>
                    {note && <p className={styles.note}>{note}</p>}
                  </div>
                ))}
                <a
                  className={styles.enquire}
                  href={waLink(branch.wa, `Hello Bitana’s! I’d like to ask about ${title.toLowerCase()} at your ${branchName} branch. Please confirm the price and availability.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ask about ${title.toLowerCase()} in ${branchName} on WhatsApp (opens in a new tab)`}
                >
                  Ask {branchName} on WhatsApp
                </a>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
