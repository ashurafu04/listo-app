import styles from "../PrincipalFormsStyle.module.css";

export default function VehicleForm({ register }) {
  return (
    <div className={styles.formContainer}>
      <div className={styles.inputGroup}>
        <input 
          {...register("brand")} 
          className={styles.input} 
          placeholder="Brand (e.g. Toyota, BMW)" 
          required 
        />
      </div>

      <div className={styles.inputGroup}>
        <input 
          {...register("model")} 
          className={styles.input} 
          placeholder="Model (e.g. Camry, X3)" 
          required 
        />
      </div>

      <div className={styles.inputGroup}>
        <input 
          {...register("mileage")} 
          className={styles.input} 
          type="number" 
          placeholder="Mileage (km)" 
          min="0"
          required 
        />
      </div>

      <div className={styles.inputGroup}>
        <input 
          {...register("year")} 
          className={styles.input} 
          type="number" 
          placeholder="Year (e.g. 2023)" 
          min="1900"
          max={new Date().getFullYear() + 1}
          required 
        />
      </div>

      <div className={styles.inputGroup}>
        <input 
          {...register("fuel")} 
          className={styles.input} 
          placeholder="Fuel Type (e.g. Gasoline, Diesel)" 
          required 
        />
      </div>

      <div className={styles.inputGroup}>
        <select {...register("transmission")} className={styles.select} required>
          <option value="">-- Select Transmission --</option>
          <option value="manual">Manual</option>
          <option value="automatic">Automatic</option>
          <option value="semi-automatic">Semi-Automatic</option>
        </select>
      </div>

      <div className={styles.inputGroup}>
        <input 
          {...register("color")} 
          className={styles.input} 
          placeholder="Color (Optional)" 
        />
      </div>

      <div className={styles.inputGroup}>
        <select {...register("condition")} className={styles.select} required>
          <option value="">-- Select Condition --</option>
          <option value="new">New</option>
          <option value="used like new">Used Like New</option>
          <option value="used">Used</option>
        </select>
      </div>
    </div>
  );
}