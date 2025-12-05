'use client'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { useState, useEffect } from 'react'


const AddressSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(10),
  address: z.string().min(5),
  city: z.string().min(2),
  pincode: z.string().min(4),
  state: z.string().min(2),
})

type AddressInput = z.infer<typeof AddressSchema>

export default async function EditAddress({data,id}:{data:{},id:string}) {
  console.log('EditAddress data:', data)
  console.log('EditAddress id:', id)
  const [formData, setFormData] = useState<AddressInput>({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    state: '',
  })

  const [loading, setLoading] = useState(true)


  // Update address
  const handleUpdateAddress = async () => {
    
  }

  if (loading) return <p>Loading...</p>

  return (
    <div className="p-4 border rounded-xl mb-6 space-y-3">
      <input
        className="w-full p-2 border rounded"
        placeholder="Full Name"
        value={formData.fullName}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, fullName: e.target.value }))
        }
      />

      <input
        className="w-full p-2 border rounded"
        placeholder="Phone"
        value={formData.phone}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, phone: e.target.value }))
        }
      />

      <textarea
        className="w-full p-2 border rounded"
        placeholder="Complete Address"
        value={formData.address}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, address: e.target.value }))
        }
      />

      <input
        className="w-full p-2 border rounded"
        placeholder="City"
        value={formData.city}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, city: e.target.value }))
        }
      />

      <input
        className="w-full p-2 border rounded"
        placeholder="State"
        value={formData.state}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, state: e.target.value }))
        }
      />

      <input
        className="w-full p-2 border rounded"
        placeholder="Pincode"
        value={formData.pincode}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, pincode: e.target.value }))
        }
      />

      <Button onClick={handleUpdateAddress}>Update Address</Button>
    </div>
  )
}
