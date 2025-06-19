import { useForm } from "react-hook-form";
import styles from "./ListingForm.module.css";

export default function ListingForm({ onSubmit }) {
  const { register, handleSubmit, watch } = useForm();
  const selectedCategory = watch("category");

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      encType="multipart/form-data"
      className={styles.formContainer}
    >
      <div className={styles.inputGroup}>
        <input
          {...register("title")}
          className={styles.input}
          placeholder="Title"
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <textarea
          {...register("description")}
          className={styles.input}
          placeholder="Description"
          rows={4}
        />
      </div>

      <div className={styles.inputGroup}>
        <input
          {...register("city")}
          className={styles.input}
          placeholder="City"
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <input
          {...register("price")}
          className={styles.input}
          placeholder="Price"
          type="number"
          min="0"
          step="0.01"
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <select {...register("mode")} className={styles.select} required>
          <option value="">-- Select Mode --</option>
          <option value="sell">Sell</option>
          <option value="rent">Rent</option>
        </select>
      </div>

      <div className={styles.inputGroup}>
        <select {...register("category")} className={styles.select} required>
          <option value="">-- Select Category --</option>
          <option value="vehicle">Vehicle</option>
          <option value="real_estate">Real Estate</option>
          <option value="it_device">IT Devices</option>
          <option value="land">Land</option>
          <option value="other">Other</option>
        </select>
      </div>

      {selectedCategory === "vehicle" && (
        <div className={styles.inputGroup}>
          <select
            {...register("vehicle_type")}
            className={styles.select}
            required
          >
            <option value="">-- Select Vehicle Type --</option>
            <option value="car">Car</option>
            <option value="bus">Bus</option>
            <option value="truck">Truck</option>
            <option value="motorcycle">Motorcycle</option>
          </select>
        </div>
      )}

      <div className={styles.inputGroup}>
        <input
          {...register("images")}
          type="file"
          accept="image/*"
          multiple
          className={styles.input}
        />
      </div>

      <div className={styles.inputGroup}>
        <button type="submit" className={styles.submitButton}>
          Create Listing
        </button>
      </div>
    </form>
  );
}
