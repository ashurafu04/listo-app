import { useState } from "react";
import ListingForm from "../../components/listing/ListingForm";
import CarForm from "../../components/listing/vehicule/CarForm";
import BusForm from "../../components/listing/vehicule/BusForm";
import TruckForm from "../../components/listing/vehicule/TruckForm";
import MotorcycleForm from "../../components/listing/vehicule/MotorcycleForm";

export default function VehiculePage() {
  const [listingData, setListingData] = useState(null);
  const [vehicleType, setVehicleType] = useState("");

  const handleListingSubmit = (data) => {
    setListingData(data); // stocke les infos générales
  };

  const handleVehicleSubmit = (vehicleData) => {
    const fullForm = {
      ...listingData,
      ...vehicleData,
    };

    // 💡 Envoie ici fullForm vers ton backend avec axios ou fetch
    console.log("Formulaire complet :", fullForm);
  };

  return (
    <div>
      {!listingData && (
        <ListingForm
          onSubmit={(data) => {
            if (data.category === "vehicles") {
              setVehicleType(data.vehicle_type);
              handleListingSubmit(data);
            } else {
              // Optionnel : gérer les autres catégories
              alert("Ce formulaire est réservé à la catégorie Véhicule.");
            }
          }}
        />
      )}

      {listingData && vehicleType === "cars" && (
        <CarForm onSubmit={handleVehicleSubmit} />
      )}
      {listingData && vehicleType === "buses" && (
        <BusForm onSubmit={handleVehicleSubmit} />
      )}
      {listingData && vehicleType === "trucks" && (
        <TruckForm onSubmit={handleVehicleSubmit} />
      )}
      {listingData && vehicleType === "motorcycles" && (
        <MotorcycleForm onSubmit={handleVehicleSubmit} />
      )}
    </div>
  );
}
