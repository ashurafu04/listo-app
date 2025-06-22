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
          <option value="vehicles">Vehicle</option>
          <option value="real_estates">Real Estate</option>
          <option value="it_devices">IT Devices</option>
          <option value="lands">Land</option>
          <option value="others">Other</option>
        </select>
      </div>

      {selectedCategory === "vehicles" && (
        <div className={styles.inputGroup}>
          <select
            {...register("vehicle_type")}
            className={styles.select}
            required
          >
            <option value="">-- Select Vehicle Type --</option>
            <option value="cars">Car</option>
            <option value="buses">Bus</option>
            <option value="trucks">Truck</option>
            <option value="motorcycles">Motorcycle</option>
          </select>
        </div>
      )}

      {selectedCategory === "real_estates" && (
        <div className={styles.inputGroup}>
          <select
            {...register("real_estates_type")}
            className={styles.select}
            required
          >
            <option value="">-- Select Vehicle Type --</option>
            <option value="apartments">Apartment</option>
            <option value="studios">Studio</option>
            <option value="houses">House</option>
            <option value="villas">Villa</option>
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
