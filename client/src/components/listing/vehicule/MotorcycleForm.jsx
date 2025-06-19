import { useForm } from "react-hook-form";
import VehicleForm from "./VehicleForm";
import styles from "./MotorcycleForm.module.css";

export default function MotorcycleForm({ onSubmit }) {
  const { register, handleSubmit } = useForm();

  return (
    <div className={styles.motorcycleForm}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <VehicleForm register={register} />
        
        <div className={styles.additionalFields}>
          <div className={styles.fieldsGrid}>
            <div className={styles.inputGroup}>
              <select {...register("moto_type")} className={styles.select} required>
                <option value="">-- Select Motorcycle Type --</option>
                <option value="sport">Sport</option>
                <option value="cruiser">Cruiser</option>
                <option value="touring">Touring</option>
                <option value="off_road">Off-Road</option>
                <option value="scooter">Scooter</option>
                <option value="naked">Naked</option>
                <option value="adventure">Adventure</option>
              </select>
            </div>

            <div className={styles.inputGroup}>
              <input 
                {...register("cc")} 
                className={styles.input}
                type="number" 
                placeholder="Engine Displacement (cc)" 
                min="50"
                max="2000"
                required 
              />
            </div>
          </div>

          <div className={styles.divider}></div>

          <button type="submit" className={styles.submitButton}>
            Submit Motorcycle Information
          </button>
        </div>
      </form>
    </div>
  );
}