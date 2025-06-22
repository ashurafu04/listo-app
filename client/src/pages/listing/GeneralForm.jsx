import { useState } from "react";
import ListingForm from "../../components/listing/ListingForm";

// ...autres véhicules
import CarForm from "../../components/listing/vehicule/CarForm";
import BusForm from "../../components/listing/vehicule/BusForm";
import TruckForm from "../../components/listing/vehicule/TruckForm";
import MotorcycleForm from "../../components/listing/vehicule/MotorcycleForm";

// ...autres real_estates
import ApartmentForm from "../../components/listing/real_estates/ApartmentForm";
import StudioForm from "../../components/listing/real_estates/StudioForm";
import HouseForm from "../../components/listing/real_estates/HouseForm";
import VillaForm from "../../components/listing/real_estates/VillaForm";



const formsMap = {
  vehicles: {
    cars: CarForm,
    buses: BusForm,
    trucks: TruckForm,
    motorcycles: MotorcycleForm,
  },
  real_estates: {
    apartments: ApartmentForm,
    studios: StudioForm,
    houses: HouseForm,
    villas: VillaForm
  },
  // ... autres catégories
};

export default function GeneralForm() {
  const [listingData, setListingData] = useState(null);
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");

  const handleListingSubmit = (data) => {
    setListingData(data);
    setCategory(data.category);
    setType(data.vehicle_type || data.real_estates_type || ""); 
  };

  const handleDetailSubmit = (detailData) => {
    const fullForm = { ...listingData, ...detailData };
    console.log("Formulaire complet :", fullForm);
  };

  if (!listingData) {
    return <ListingForm onSubmit={handleListingSubmit} />;
  }

  const SpecificForm = formsMap[category]?.[type];

  return SpecificForm ? (
    <SpecificForm onSubmit={handleDetailSubmit} />
  ) : (
    <div>Aucun formulaire disponible pour cette catégorie/type.</div>
  );
}
