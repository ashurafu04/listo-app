import { useForm } from "react-hook-form";
import VehicleForm from "./VehicleForm";
import styles from "./MotorcycleForm.module.css"; // Réutilise les mêmes styles

export default function TruckForm({ onSubmit }) {
  const { register, handleSubmit } = useForm();

  return (
    <div className={styles.motorcycleForm}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <VehicleForm register={register} />

        <div className={styles.additionalFields}>
          <div className={styles.fieldsGrid}>
            <div className={styles.inputGroup}>
              <select {...register("truck_type")} className={styles.select} required>
                <option value="">-- Select Truck Type --</option>
                <option value="pickup">Pickup</option>
                <option value="semi">Semi-trailer</option>
                <option value="flatbed">Flatbed</option>
                <option value="box">Box Truck</option>
                <option value="tanker">Tanker</option>
              </select>
            </div>

            <div className={styles.inputGroup}>
              <input
                {...register("axle_count")}
                className={styles.input}
                type="number"
                placeholder="Axle Count"
                min="2"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <input
                {...register("payload_capacity")}
                className={styles.input}
                type="number"
                step="0.01"
                placeholder="Payload Capacity (kg/tons)"
                min="0"
                required
              />
            </div>
          </div>

          <div className={styles.divider}></div>

          <button type="submit" className={styles.submitButton}>
            Submit Truck Information
          </button>
        </div>
      </form>
    </div>
  );
}
