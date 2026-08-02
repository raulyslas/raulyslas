"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import styles from "./elya.module.css";

type CareMode = "home" | "online";
type Picker = "date" | "time" | null;
type IconName =
  | "account"
  | "battery"
  | "calendar"
  | "cellular"
  | "clock"
  | "doctor"
  | "home"
  | "laptop"
  | "sos"
  | "wifi";

const dateOptions = ["Today", "Tomorrow", "Fri 24 Apr"];
const timeOptions = ["11:45 a.m.", "12:30 p.m.", "4:15 p.m."];

function Icon({ name }: { name: IconName }) {
  const paths: Record<
    Exclude<IconName, "battery" | "cellular" | "wifi">,
    ReactNode
  > = {
    account: (
      <>
        <circle cx="12" cy="8" r="3.25" />
        <path d="M5.5 20c.55-4.15 2.7-6.2 6.5-6.2s5.95 2.05 6.5 6.2" />
      </>
    ),
    calendar: (
      <>
        <rect x="3.5" y="5.5" width="17" height="15" rx="2" />
        <path d="M7.5 3.5v4M16.5 3.5v4M3.5 10h17M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5v5l3.5 2" />
      </>
    ),
    doctor: (
      <>
        <path d="M8 4v6a4 4 0 0 0 8 0V4M6 4h4M14 4h4" />
        <path d="M12 14v1.5a4 4 0 0 0 8 0v-1" />
        <circle cx="20" cy="12.5" r="1.5" />
      </>
    ),
    home: (
      <>
        <path d="M3 11.25 12 4l9 7.25" />
        <path d="M5.5 10v10h13V10M9.5 20v-6h5v6" />
      </>
    ),
    laptop: (
      <>
        <rect x="4.25" y="5" width="15.5" height="11.5" rx="1.5" />
        <path d="M2.75 19.5h18.5" />
      </>
    ),
    sos: (
      <>
        <path d="M6.5 17.5v-5.25a5.5 5.5 0 0 1 11 0v5.25" />
        <path d="M4.5 20h15M9 8.25h6M12 3V1.75M5.5 5 4 3.5M18.5 5 20 3.5" />
      </>
    ),
  };

  if (name === "cellular") {
    return (
      <span className={styles.cellularIcon}>
        <i /><i /><i /><i />
      </span>
    );
  }

  if (name === "wifi") {
    return (
      <svg
        aria-hidden="true"
        className={styles.statusWifiIcon}
        fill="none"
        viewBox="0 0 18 14"
      >
        <path d="M1.5 4.5a11.2 11.2 0 0 1 15 0M4.3 7.4a7 7 0 0 1 9.4 0M7.1 10.2a2.8 2.8 0 0 1 3.8 0" />
        <circle cx="9" cy="12.2" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "battery") {
    return (
      <span className={styles.batteryIcon}>
        <i />
      </span>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={styles.elyaIcon}
      fill="none"
      viewBox="0 0 24 24"
    >
      <g
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.65"
      >
        {paths[name]}
      </g>
    </svg>
  );
}

export default function ElyaPrototype() {
  const [careMode, setCareMode] = useState<CareMode>("home");
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("Today");
  const [time, setTime] = useState("11:45 a.m.");
  const [picker, setPicker] = useState<Picker>(null);
  const [submitted, setSubmitted] = useState(false);
  const deviceRef = useRef<HTMLDivElement>(null);

  const needsAddress = careMode === "home" && address.trim().length < 4;

  useEffect(() => {
    if (!picker) return;
    deviceRef.current
      ?.querySelector<HTMLElement>('[role="dialog"] h4')
      ?.focus();
  }, [picker]);

  function chooseCareMode(mode: CareMode) {
    setCareMode(mode);
    setSubmitted(false);
  }

  function completeVisit() {
    setSubmitted(true);
  }

  return (
    <div className={styles.focusedPrototype}>
      <aside className={styles.focusedNotes}>
        <span className={styles.prototypeLive}>
          <i aria-hidden="true" />
          Focus screen / 01
        </span>
        <h3>Original composition. Material behaviour.</h3>
        <p>
          The hierarchy and visual treatment come directly from the Elya
          screen. Material 3 improves the controls, states, typography and
          accessibility without replacing its character.
        </p>
        <dl>
          <div>
            <dt>Service choice</dt>
            <dd>Segmented button</dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd>Filled text field</dd>
          </div>
          <div>
            <dt>Date & time</dt>
            <dd>Picker fields + modal sheet</dd>
          </div>
          <div>
            <dt>Completion</dt>
            <dd>Filled button + live status</dd>
          </div>
          <div>
            <dt>Destinations</dt>
            <dd>Material navigation bar</dd>
          </div>
        </dl>
      </aside>

      <div
        aria-label="Interactive reconstruction of the original Elya visit configuration screen"
        className={styles.focusedDevice}
        ref={deviceRef}
      >
        <div className={styles.focusedStatusBar} aria-hidden="true">
          <strong>9:41</strong>
          <span className={styles.statusIndicators}>
            <Icon name="cellular" />
            <Icon name="wifi" />
            <Icon name="battery" />
          </span>
        </div>

        <main className={styles.focusedScreen}>
          <button className={styles.originalPromoCard} type="button">
            <span>
              Know more about our at-home
              <br />
              and online visits
            </span>
            <b aria-hidden="true">→</b>
          </button>

          <section className={styles.focusedForm} aria-labelledby="visit-title">
            <h3 id="visit-title">Configure your visit</h3>

            <fieldset className={styles.originalSegmented}>
              <legend className={styles.srOnly}>Type of medical visit</legend>
              <label
                className={careMode === "home" ? styles.originalSelected : ""}
              >
                <input
                  checked={careMode === "home"}
                  name="visit-type"
                  onChange={() => chooseCareMode("home")}
                  type="radio"
                  value="home"
                />
                <span className={styles.originalServiceIcon} aria-hidden="true">
                  <Icon name="home" />
                </span>
                <span>
                  <strong>Visit me at home</strong>
                  <small>At your place in 2 hours</small>
                </span>
              </label>

              <label
                className={careMode === "online" ? styles.originalSelected : ""}
              >
                <input
                  checked={careMode === "online"}
                  name="visit-type"
                  onChange={() => chooseCareMode("online")}
                  type="radio"
                  value="online"
                />
                <span className={styles.originalServiceIcon} aria-hidden="true">
                  <Icon name="laptop" />
                </span>
                <span>
                  <strong>Online visit</strong>
                  <small>Immediate availability</small>
                </span>
              </label>
            </fieldset>

            {careMode === "home" ? (
              <label className={styles.originalTextField}>
                <span>Where should we visit you?</span>
                <input
                  aria-describedby="address-support"
                  aria-invalid={submitted && needsAddress}
                  autoComplete="street-address"
                  onChange={(event) => {
                    setAddress(event.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Please add your address"
                  type="text"
                  value={address}
                />
                <small id="address-support">
                  {submitted && needsAddress
                    ? "Add an address before continuing."
                    : "Only used to arrange this visit."}
                </small>
              </label>
            ) : (
              <div className={styles.onlineAvailability}>
                <span aria-hidden="true">✓</span>
                <span>
                  <strong>A doctor is available now</strong>
                  <small>No address is needed for an online visit.</small>
                </span>
              </div>
            )}

            <div className={styles.originalScheduleFields}>
              <button onClick={() => setPicker("date")} type="button">
                <span className={styles.scheduleIcon} aria-hidden="true">
                  <Icon name="calendar" />
                </span>
                <span>
                  <small>Date</small>
                  <strong>{date}</strong>
                </span>
                <b aria-hidden="true">⌄</b>
              </button>
              <button onClick={() => setPicker("time")} type="button">
                <span className={styles.scheduleIcon} aria-hidden="true">
                  <Icon name="clock" />
                </span>
                <span>
                  <small>Time</small>
                  <strong>{time}</strong>
                </span>
                <b aria-hidden="true">⌄</b>
              </button>
            </div>

            <button
              className={styles.originalPrimaryAction}
              onClick={completeVisit}
              type="button"
            >
              Continue with this visit
            </button>

            <div className={styles.focusedLiveStatus} aria-live="polite">
              {submitted && !needsAddress && (
                <span>
                  <b aria-hidden="true">✓</b>
                  Visit details saved. The next screen will confirm your doctor.
                </span>
              )}
            </div>
          </section>
        </main>

        <nav className={styles.originalBottomNav} aria-label="Elya navigation">
          {[
            ["home", "Start", true],
            ["doctor", "Doctor", false],
            ["account", "Account", false],
            ["clock", "History", false],
            ["sos", "S.O.S.", false],
          ].map(([icon, label, active]) => (
            <button
              aria-current={active ? "page" : undefined}
              className={label === "S.O.S." ? styles.originalSos : ""}
              key={String(label)}
              type="button"
            >
              <span aria-hidden="true">
                <Icon name={icon as IconName} />
              </span>
              {label}
            </button>
          ))}
        </nav>

        {picker && (
          <div
            aria-label={`Choose a ${picker}`}
            aria-modal="true"
            className={styles.focusedSheetScrim}
            role="dialog"
          >
            <div className={styles.focusedSheet}>
              <div className={styles.sheetHandle} aria-hidden="true" />
              <header>
                <div>
                  <span>Configure your visit</span>
                  <h4 tabIndex={-1}>
                    Choose a {picker === "date" ? "date" : "time"}
                  </h4>
                </div>
                <button
                  aria-label="Close picker"
                  onClick={() => setPicker(null)}
                  type="button"
                >
                  ×
                </button>
              </header>
              <fieldset>
                <legend className={styles.srOnly}>
                  Available {picker === "date" ? "dates" : "times"}
                </legend>
                {(picker === "date" ? dateOptions : timeOptions).map(
                  (option) => {
                    const selected =
                      picker === "date" ? option === date : option === time;
                    return (
                      <label key={option}>
                        <input
                          checked={selected}
                          name={`selected-${picker}`}
                          onChange={() => {
                            if (picker === "date") setDate(option);
                            else setTime(option);
                            setPicker(null);
                            setSubmitted(false);
                          }}
                          type="radio"
                          value={option}
                        />
                        <span>{option}</span>
                      </label>
                    );
                  },
                )}
              </fieldset>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
