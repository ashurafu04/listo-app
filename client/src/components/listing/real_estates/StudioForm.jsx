import { useForm } from "react-hook-form";
import RealEstatesForm from "./RealEstatesForm";
import styles from "./General.module.css";

export default function StudioForm({ onSubmit, sectionTitle = "Studio Specific Details" }) {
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
                  {...register("kitchenette")} 
                  className={styles.checkbox}
                />
                <span className={styles.checkboxText}>Kitchenette</span>
              </label>
            </div>

            <div className={styles.inputGroup}>
              <input 
                type="number" 
                placeholder="Floor" 
                {...register("floor")} 
                className={styles.input}
                min="0"
                max="200"
              />
            </div>

            <div className={styles.inputGroup}>
              <input 
                type="number" 
                placeholder="Condo Fees (€)" 
                {...register("condo_fees")} 
                className={styles.input}
                min="0"
                step="0.01"
              />
            </div>

            <div className={styles.inputGroup}>
              <select {...register("standing")} className={styles.select} required>
                <option value="">-- Select Standing --</option>
                <option value="affordable">Affordable</option>
                <option value="mid-range">Mid-range</option>
                <option value="high-end">High-end</option>
              </select>
            </div>
          </div>

          <div className={styles.divider}></div>

          <button type="submit" className={styles.submitButton}>
            Submit Studio Information
          </button>
        </div>
      </form>
    </div>
  );
}