import styles from "../vehicule/VehicleForm.module.css"; // ou un style dédié

export default function RealEstatesForm({ register }) {
  return (
    <div className={styles.formContainer}>
    
      <div className={styles.inputGroup}>
        <input 
          {...register("delivery")} 
          className={styles.input} 
          placeholder="Delivery" 
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <input 
          {...register("property_age")} 
          type="number"
          min="0"
          className={styles.input} 
          placeholder="Property Age (years)" 
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <label className={styles.checkboxLabel}>
          <input {...register("elevator")} type="checkbox" className={styles.checkbox} />
          <span className={styles.checkboxText}>Elevator</span>
        </label>
      </div>

      <div className={styles.inputGroup}>
        <input 
          {...register("area")} 
          type="number"
          min="0"
          className={styles.input} 
          placeholder="Area (m²)" 
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <input 
          {...register("living_area")} 
          type="number"
          min="0"
          className={styles.input} 
          placeholder="Living Area (m²)" 
        />
      </div>

      <div className={styles.inputGroup}>
        <input 
          {...register("rooms")} 
          type="number"
          min="0"
          className={styles.input} 
          placeholder="Rooms" 
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <input 
          {...register("bath_rooms")} 
          type="number"
          min="0"
          className={styles.input} 
          placeholder="Bathrooms" 
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <input 
          {...register("living_rooms")} 
          type="number"
          min="0"
          className={styles.input} 
          placeholder="Living Rooms" 
        />
      </div>

      <div className={styles.inputGroup}>
        <input 
          {...register("balconies")} 
          type="number"
          min="0"
          className={styles.input} 
          placeholder="Balconies" 
        />
      </div>

      <div className={styles.inputGroup}>
        <label className={styles.checkboxLabel}>
          <input {...register("parking")} type="checkbox" className={styles.checkbox} />
          <span className={styles.checkboxText}>Parking</span>
        </label>
      </div>
    </div>
  );
}
