import { useState } from "react";
import ListingForm from "../../components/listing/ListingForm";
import axios from 'axios';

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

  const handleDetailSubmit = async (detailData) => {
    const fullForm = { ...listingData, ...detailData };

    const listingAppData = {
      title: fullForm.title,
      description: fullForm.description,
      price: fullForm.price,
      city: fullForm.city,
      mode: fullForm.mode,
      category: fullForm.category,
    };

    const otherAppData = {
      brand: fullForm.brand,
      model: fullForm.model,
      year: fullForm.year,
      color: fullForm.color,
      condition: fullForm.condition,
      body_type: fullForm.body_type,
      doors: fullForm.doors,
      mileage: fullForm.mileage,
      fuel: fullForm.fuel,
      horsepower: fullForm.horsepower,
      transmission: fullForm.transmission,
    };

    try {
      const accessToken = localStorage.getItem('accessToken');
      const listingRes = await axios.post(
        'http://localhost:8000/api/listings/', listingAppData, {
          headers: {
            Authorization: `Bearer ${accessToken}`,  // accessToken = token reçu au login
          }
        });

      const listingId = listingRes.data.id;

      // Envoi des images
      if (fullForm.images && fullForm.images.length > 0) {
        for (let i = 0; i < fullForm.images.length; i++) {
          const formData = new FormData();
          formData.append('image', fullForm.images[i]);
          formData.append('listing', listingId);

          await axios.post(
            'http://localhost:8000/api/photos/',
            formData,
            {
              headers: {
                'Content-Type': 'multipart/form-data',
                 Authorization: `Bearer ${accessToken}`,
              },
            }
          );
        }
      }

      // Envoi des données secondaires vers la 2e app
      await axios.post(
        `http://localhost:8000/api/${fullForm.category}/`,
        {
          ...otherAppData,
          listing: listingId,
        }
      );

      console.log("Données envoyées avec succès.");
    } catch (error) {
      console.error("Erreur lors de l’envoi :", error);
    }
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
