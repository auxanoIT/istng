import {
  Lightbulb,
  Fan,
  Tv,
  AirVent,
  Refrigerator,
  Snowflake,
  Laptop,
  Monitor,
  Droplets,
  WashingMachine,
  Microwave,
  Plug,
  Cctv,
  Router,
  Printer,
  Factory,
  Plus,
  Minus,
  X,
  Check,
} from "lucide-react";
import {
  capacity,
  devices,
  floors,
  options,
  type Solar,
} from "@/lib/solar-assessment";
import styles from "./solar-assessment.module.css";

type Props = { value: Solar; onChange: (value: Solar) => void };
const icons = [
  Lightbulb,
  Fan,
  Tv,
  AirVent,
  Refrigerator,
  Snowflake,
  Laptop,
  Monitor,
  Droplets,
  WashingMachine,
  Microwave,
  Plug,
  Cctv,
  Router,
  Printer,
  Factory,
];

function choices(items: string[]) {
  return items.map((item) => <option key={item}>{item}</option>);
}

export function ContactMethod({ value, onChange }: Props) {
  return (
    <label className={styles.field}>
      Preferred contact method
      <select
        value={value.contact}
        onChange={(e) => onChange({ ...value, contact: e.target.value })}
      >
        {choices(options.contact)}
      </select>
    </label>
  );
}

export function SolarAssessment({ value: s, onChange }: Props) {
  const update = (patch: Partial<Solar>) => onChange({ ...s, ...patch });
  type Device = Solar["appliances"][number];
  const add = (name: Device["name"]) =>
    update({
      appliances: [
        ...s.appliances,
        { name, quantity: 1, custom: "", rating: "" },
      ],
    });
  const remove = (index: number) =>
    update({ appliances: s.appliances.filter((_, i) => i !== index) });
  const edit = (index: number, patch: Partial<Device>) =>
    update({
      appliances: s.appliances.map((a, i) =>
        i === index ? { ...a, ...patch } : a,
      ),
    });
  const changeLevels = (levels: number) =>
    update({ levels, occupied: levels === 1 ? "Ground floor" : "" });

  return (
    <div className={styles.box} data-solar-assessment="">
      <fieldset>
        <legend>What would you like to power?</legend>
        <p>Choose all that apply, then adjust the quantities below.</p>
        <div className={styles.grid}>
          {devices.map((name, i) => {
            const Icon = icons[i];
            const index = s.appliances.findIndex((a) => a.name === name);
            return (
              <button
                key={name}
                type="button"
                aria-pressed={index >= 0}
                disabled={index < 0 && s.appliances.length >= 40}
                onClick={() => (index < 0 ? add(name) : remove(index))}
              >
                <Icon size={17} />
                {name}
                {index >= 0 && <Check size={15} />}
              </button>
            );
          })}
        </div>
        <label className={styles.help}>
          <input
            type="checkbox"
            required={!s.appliances.length}
            onInvalid={(e) =>
              e.currentTarget.setCustomValidity(
                "Choose at least one appliance or tick this box for help.",
              )
            }
            ref={(input) => {
              input?.setCustomValidity("");
            }}
            checked={s.help}
            onChange={(e) => update({ help: e.target.checked })}
          />
          I need help identifying my appliances
        </label>
        {s.appliances.map((a, i) => {
          const label =
            a.name === "Other" ? "Custom appliance " + (i + 1) : a.name;
          return (
            <div key={a.name + i} className={styles.item}>
              {a.name === "Other" ? (
                <input
                  required
                  aria-label={label}
                  placeholder="Appliance name"
                  maxLength={80}
                  pattern=".*\S.*"
                  value={a.custom}
                  onChange={(e) => edit(i, { custom: e.target.value })}
                />
              ) : (
                <strong>{a.name}</strong>
              )}
              <div className={styles.count}>
                <button
                  type="button"
                  aria-label={"Decrease " + label}
                  disabled={a.quantity <= 1}
                  onClick={() => edit(i, { quantity: a.quantity - 1 })}
                >
                  <Minus size={15} />
                </button>
                <input
                  aria-label={label + " quantity"}
                  type="number"
                  min={1}
                  max={999}
                  required
                  value={a.quantity || ""}
                  onChange={(e) =>
                    edit(i, { quantity: Number(e.target.value) })
                  }
                />
                <button
                  type="button"
                  aria-label={"Increase " + label}
                  disabled={a.quantity >= 999}
                  onClick={() => edit(i, { quantity: a.quantity + 1 })}
                >
                  <Plus size={15} />
                </button>
                <button
                  type="button"
                  aria-label={"Remove " + label}
                  onClick={() => remove(i)}
                >
                  <X size={16} />
                </button>
              </div>
              {a.name === "Air conditioner" ? (
                <select
                  required
                  aria-label="Air conditioner capacity"
                  value={a.rating}
                  onChange={(e) => edit(i, { rating: e.target.value })}
                >
                  <option value="">Select AC capacity</option>
                  {choices(capacity)}
                </select>
              ) : [
                  "Water pump",
                  "Other",
                  "Office equipment",
                  "Industrial equipment",
                ].includes(a.name) ? (
                <input
                  aria-label={label + " rating"}
                  maxLength={40}
                  placeholder="Power rating if known (e.g. 1 HP)"
                  value={a.rating}
                  onChange={(e) => edit(i, { rating: e.target.value })}
                />
              ) : null}
            </div>
          );
        })}
        <button
          type="button"
          disabled={s.appliances.length >= 40}
          onClick={() => add("Other")}
        >
          <Plus size={16} />
          Add another appliance
        </button>
      </fieldset>
      <div className={styles.grid}>
        <label>
          Backup duration
          <select
            required
            value={s.backup}
            onChange={(e) => update({ backup: e.target.value })}
          >
            <option value="">Select hours</option>
            {choices(options.backup)}
          </select>
        </label>
        <label>
          When do you need power?
          <select
            required
            value={s.usage}
            onChange={(e) => update({ usage: e.target.value })}
          >
            <option value="">Select a time</option>
            {choices(options.usage)}
          </select>
        </label>
      </div>
      <fieldset>
        <legend>Where will we install the system?</legend>
        <div className={styles.grid}>
          <label>
            State / FCT
            <input
              required
              maxLength={100}
              pattern=".*\S.*"
              placeholder="e.g. Lagos"
              value={s.state}
              onChange={(e) => update({ state: e.target.value })}
            />
          </label>
          <label>
            City / Area
            <input
              required
              maxLength={100}
              pattern=".*\S.*"
              placeholder="e.g. Ikeja"
              value={s.area}
              onChange={(e) => update({ area: e.target.value })}
            />
          </label>
        </div>
        <label>
          Property type
          <select
            required
            value={s.property}
            onChange={(e) => {
              const property = e.target.value;
              update({
                property,
                levels: property === "Bungalow" ? 1 : 0,
                occupied: property === "Bungalow" ? "Ground floor" : "",
              });
            }}
          >
            <option value="">Select property type</option>
            {choices(options.property)}
          </select>
        </label>
        {s.property && s.property !== "Bungalow" && (
          <>
            <label>
              How many floors, including the ground floor?
              <input
                type="number"
                min={1}
                max={200}
                required
                placeholder="Ground + 2 upper floors = 3"
                value={s.levels || ""}
                onChange={(e) => changeLevels(Number(e.target.value))}
              />
            </label>
            {s.levels > 1 && s.levels <= 200 && (
              <label>
                Which floor do you occupy?
                <select
                  required
                  value={s.occupied}
                  onChange={(e) => update({ occupied: e.target.value })}
                >
                  <option value="">Choose your floor</option>
                  {choices(floors(s.levels))}
                </select>
              </label>
            )}
          </>
        )}
      </fieldset>
    </div>
  );
}
