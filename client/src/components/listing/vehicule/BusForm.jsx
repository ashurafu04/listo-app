import { useForm } from "react-hook-form";
import VehicleForm from "./VehicleForm";
import styles from "./BusForm.module.css";

export default function BusForm({ onSubmit }) {
  const { register, handleSubmit } = useForm();

  return (
    <div className={styles.busForm}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <VehicleForm register={register} />
        
        <div className={styles.additionalFields}>
          <div className={styles.fieldsGrid}>
            <div className={styles.inputGroup}>
              <select {...register("bus_type")} className={styles.select} required>
                <option value="">-- Select Bus Type --</option>
                <option value="minibus">Minibus</option>
                <option value="city_bus">City Bus</option>
                <option value="coach">Coach</option>
                <option value="double_decker">Double Decker</option>
                <option value="school_bus">School Bus</option>
              </select>
            </div>

            <div className={styles.inputGroup}>
              <input 
                {...register("seats")} 
                className={styles.input}
                type="number" 
                placeholder="Number of Seats" 
                min="6"
                max="100"
                required 
              />
            </div>
          </div>

          <div className={styles.divider}></div>

          <button type="submit" className={styles.submitButton}>
            Submit Bus Information
          </button>
        </div>
      </form>
    </div>
  );
}