import { useForm } from "react-hook-form";
import VehicleForm from "./VehicleForm";
import styles from "./CarForm.module.css";

export default function CarForm({ onSubmit }) {
  const { register, handleSubmit } = useForm();

  return (
    <div className={styles.carForm}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <VehicleForm register={register} />
        
        <div className={styles.additionalFields}>
          <div className={styles.fieldsGrid}>
            <div className={styles.inputGroup}>
              <input 
                {...register("horsepower")} 
                className={styles.input}
                type="number" 
                placeholder="Horsepower (HP)" 
                min="50"
                max="2000"
                required 
              />
            </div>

            <div className={styles.inputGroup}>
              <select {...register("body_type")} className={styles.select} required>
                <option value="">-- Select Body Type --</option>
                <option value="suv">SUV</option>
                <option value="crossover">Crossover</option>
                <option value="sedan">Sedan</option>
                <option value="hatchback">Hatchback</option>
                <option value="coupe">Coupe</option>
                <option value="convertible">Convertible</option>
                <option value="wagon">Wagon</option>
                <option value="pickup">Pickup</option>
                <option value="van">Van</option>
              </select>
            </div>

            <div className={styles.inputGroup}>
              <input 
                {...register("doors")} 
                className={styles.input}
                type="number" 
                placeholder="Number of Doors" 
                min="2"
                max="5"
              />
            </div>
          </div>

          <div className={styles.divider}></div>

          <button type="submit" className={styles.submitButton}>
            Submit Car Information
          </button>
        </div>
      </form>
    </div>
  );
}