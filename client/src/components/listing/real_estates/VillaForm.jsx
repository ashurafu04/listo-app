import { useForm } from "react-hook-form";
import RealEstatesForm from "./RealEstatesForm";
import styles from "./General.module.css";

export default function VillaForm({ onSubmit, sectionTitle = "Villa Specific Details" }) {
  const { register, handleSubmit } = useForm();

  return (
    <div className={styles.studioForm}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <RealEstatesForm register={register} />
        
        <div className={styles.additionalFields} data-section-title={sectionTitle}>
          <div className={styles.fieldsGrid}>
            <div className={styles.inputGroup}>
              <label className={styles.checkboxLabel}>
                <input 
                  type="checkbox" 
                  {...register("swimming_pool")} 
                  className={styles.checkbox}
                />
                <span className={styles.checkboxText}>Swimming Pool</span>
              </label>
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.checkboxLabel}>
                <input 
                  type="checkbox" 
                  {...register("garden")} 
                  className={styles.checkbox}
                />
                <span className={styles.checkboxText}>Garden</span>
              </label>
            </div>

            <div className={styles.inputGroup}>
              <input 
                type="number" 
                placeholder="Floors" 
                {...register("floors")} 
                className={styles.input}
                min="1"
                max="15"
              />
            </div>

            <div className={styles.inputGroup}>
              <input 
                type="number" 
                placeholder="Land Area (m²)" 
                {...register("land_area")} 
                className={styles.input}
                min="0"
                step="0.01"
              />
            </div>
          </div>

          <div className={styles.divider}></div>

          <button type="submit" className={styles.submitButton}>
            Submit Villa Information
          </button>
        </div>
      </form>
    </div>
  );
}