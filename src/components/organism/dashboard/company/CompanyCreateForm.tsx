'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import Input from '@/components/ui/Input'
import { toast } from 'react-toastify'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  createCompanyAsync,
  getCompanyAsync,
  updateCompanyAsync
} from '@/store/modules/company/thunks'
import { clearError } from '@/store/modules/company/slice'
import { fetchUserProfileAsync } from '@/store/modules/user/thunks'
import { selectUser } from '@/store/modules/user/selectors'
import {
  selectCurrentCompany,
  selectCompanyLoading,
  selectCompanyError
} from '@/store/modules/company/selectors'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { getCountries, getStates, getCities } from '@/utils/locationData'
import { Label } from '@/components/ui/label'  // If not already imported, for labels

export default function CompanyCreateForm() {
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectUser)
  const company = useAppSelector(selectCurrentCompany)
  const loading = useAppSelector(selectCompanyLoading)
  const error = useAppSelector(selectCompanyError)

  const [email, setEmail] = useState(user?.email || '')
  const [companyName, setCompanyName] = useState('')
  const [country, setCountry] = useState('')
  const [companyState, setCompanyState] = useState('')
  const [city, setCity] = useState('')
  const [postalCode, setPostalCode] = useState('')
  const [countries, setCountries] = useState<{ id: string; name: string }[]>([]);
  const [states, setStates] = useState<{ id: string; name: string }[]>([]);
  const [cities, setCities] = useState<{ id: string; name: string }[]>([]);
  const [countryCode, setCountryCode] = useState('');
  const [stateCode, setStateCode] = useState('');

  const isUpdate = !!user?.companyId

  useEffect(() => {
    const loadedCountries = getCountries();
    setCountries(loadedCountries);
  }, []);

  useEffect(() => {
    if (countryCode) {
      setStates(getStates(countryCode));
    } else {
      setStates([]);
    }
  }, [countryCode]);

 useEffect(() => {
  // Only auto-load cities when NOT in update mode (i.e., creating new company)
  // In update mode, cities are controlled by company data loading
  if (!isUpdate && countryCode && stateCode) {
    setCities(getCities(countryCode, stateCode));
  } else if (!isUpdate) {
    setCities([]); // Clear cities if no country/state selected in create mode
  }
  // In update mode, do nothing - cities are set by company useEffect
}, [countryCode, stateCode, isUpdate]);


  useEffect(() => {
    if (user?.companyId && !company) {
      dispatch(getCompanyAsync(user.companyId))
    }
  }, [user, company, dispatch])

useEffect(() => {
  if (company) {
    console.log('Company data:', company);
    setCompanyName(company.name || '');
    setCountry(company.country || '');
    setCompanyState(company.state || '');
    setPostalCode(company.postalCode || '');

    const loadedCountries = getCountries();
    setCountries(loadedCountries);

    const foundCountry = loadedCountries.find(c => c.name === company.country);
    if (foundCountry) {
      setCountryCode(foundCountry.id);
      const loadedStates = getStates(foundCountry.id);
      setStates(loadedStates);

      const foundState = loadedStates.find(s => s.name === company.state);
      if (foundState) {
        setStateCode(foundState.id);
        const loadedCities = getCities(foundCountry.id, foundState.id);
        
        // DEBUG: Check if city exists in loaded cities
        console.log('Loaded cities:', loadedCities.map(c => c.name));
        console.log('Expected city:', company.city);
        
        const cityExistsInLibrary = loadedCities.some(c => c.name === company.city);
        if (!cityExistsInLibrary && company.city) {
          console.warn(`City "${company.city}" not found in library for ${company.country}/${company.state}`);
          const citiesWithFallback = [
            ...loadedCities,
            { 
              id: company.city.toLowerCase(), 
              name: company.city 
            }
          ];
          setCities(citiesWithFallback);
          // Set city AFTER cities are loaded
          setCity(company.city);
        } else {
          setCities(loadedCities);
          // Set city AFTER cities are loaded
          setCity(company.city || '');
        }
      } else {
        setCities([]);
        setCity(company.city || ''); // Keep city even if no states
      }
    } else {
      setCity(company.city || ''); // Keep city if no country found
    }
  }
}, [company]);

  useEffect(() => {
    if (error) {
      toast.error(error, {
        autoClose: 3000,
        position: 'top-right'
      })
      dispatch(clearError())
    }
  }, [error, dispatch])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    dispatch(clearError())

    if (isUpdate && user?.companyId) {
      const hasChanges =
        companyName !== (company?.name || '') ||
        country !== (company?.country || '') ||
        companyState !== (company?.state || '') ||
        city !== (company?.city || '') ||
        postalCode !== (company?.postalCode || '')

      if (!hasChanges) {
        toast.info('No changes to update', {
          autoClose: 3000,
          position: 'top-right'
        })
        return
      }

      const result = await dispatch(
        updateCompanyAsync({
          id: user.companyId,
          payload: {
            name: companyName,
            email: '', 
            country,
            state: companyState,
            city,
            postalCode
          }
        })
      )

      if (updateCompanyAsync.fulfilled.match(result)) {
        toast.success('Company updated successfully!', {
          autoClose: 3000,
          position: 'top-right'
        })
      } else {
        toast.error('Failed to update company', {
          autoClose: 3000,
          position: 'top-right'
        })
      }
    } else {
      const result = await dispatch(
        createCompanyAsync({
          name: companyName,
          email: email,
          country,
          state: companyState,
          city,
          postalCode
        })
      )

      if (createCompanyAsync.fulfilled.match(result)) {
        toast.success('Company created successfully!', {
          autoClose: 3000,
          position: 'top-right'
        })

        if (user?.id) {
          dispatch(fetchUserProfileAsync(user.id))
        }

        setEmail('')
        setCompanyName('')
        setCountry('')
        setCompanyState('')
        setCity('')
        setPostalCode('')
      } else {
        toast.error('Failed to create company', {
          autoClose: 3000,
          position: 'top-right'
        })
      }
    }
  }

const handleCancel = () => {
  dispatch(clearError());
  if (isUpdate && company) {
    // Restore company data (same logic as useEffect)
    setCompanyName(company.name || '');
    setCountry(company.country || '');
    setCompanyState(company.state || '');
    setPostalCode(company.postalCode || '');

    const loadedCountries = getCountries();
    setCountries(loadedCountries);

    const foundCountry = loadedCountries.find(c => c.name === company.country);
    if (foundCountry) {
      setCountryCode(foundCountry.id);
      const loadedStates = getStates(foundCountry.id);
      setStates(loadedStates);

      const foundState = loadedStates.find(s => s.name === company.state);
      if (foundState) {
        setStateCode(foundState.id);
        const loadedCities = getCities(foundCountry.id, foundState.id);
        
        const cityExistsInLibrary = loadedCities.some(c => c.name === company.city);
        if (!cityExistsInLibrary && company.city) {
          const citiesWithFallback = [
            ...loadedCities,
            { id: company.city.toLowerCase(), name: company.city }
          ];
          setCities(citiesWithFallback);
        } else {
          setCities(loadedCities);
        }
        setCity(company.city || ''); // Set after cities
      } else {
        setCities([]);
        setCity(company.city || '');
      }
    }
  } else {
    // Create mode - reset all
    setCompanyName('');
    setEmail(user?.email || '');
    setCountry('');
    setCountryCode('');
    setCompanyState('');
    setStateCode('');
    setCity('');
    setPostalCode('');
    setStates([]);
    setCities([]);
  }
}

  return (
    <div className='p-6'>
      <h2 className='mb-6 text-xl font-semibold text-[#0a3356]'>
        {isUpdate ? 'Update' : 'Create'} a company
      </h2>
      <form onSubmit={handleSubmit} className='grid grid-cols-2 gap-6'>
        <Input
          label='Email'
          placeholder='Enter Email'
          value={email}
          onChange={e => setEmail(e.target.value)}
          disabled
        />
        <Input
          label='Company name'
          placeholder='Enter Company name'
          value={companyName}
          onChange={e => setCompanyName(e.target.value)}
        />
        <div>
          <Label htmlFor="country">Country</Label>
          <Select value={country} onValueChange={(val) => {
            setCountry(val);
            const found = countries.find(c => c.name === val);
            setCountryCode(found ? found.id : '');
            setCompanyState('');
            setStateCode('');
            setCity('');
          }}>
            <SelectTrigger>
              <SelectValue placeholder="Select Country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((countryItem) => (
                <SelectItem key={countryItem.id} value={countryItem.name}>
                  {countryItem.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="state">State</Label>
          <Select value={companyState} onValueChange={(val) => {
            setCompanyState(val);
            const found = states.find(s => s.name === val);
            setStateCode(found ? found.id : '');
            setCity('');
          }}>
            <SelectTrigger disabled={!states.length}>
              <SelectValue placeholder="Select State" />
            </SelectTrigger>
            <SelectContent>
              {states.map((stateItem) => (
                <SelectItem key={stateItem.id} value={stateItem.name}>
                  {stateItem.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
 <div>
  <Label htmlFor="city">City</Label>
  <Select value={city || ''} onValueChange={(val) => setCity(val)}>
    <SelectTrigger disabled={!cities.length && !city}>
      <SelectValue placeholder="Select City" />
    </SelectTrigger>
    <SelectContent>
      {/* Show existing city as first option if it exists but not in library */}
      {city && !cities.some(c => c.name === city) && (
        <SelectItem key="existing-city" value={city}>
          {city} (from saved data)
        </SelectItem>
      )}
      {/* Show all available cities */}
      {cities.map((cityItem) => (
        <SelectItem key={cityItem.id} value={cityItem.name}>
          {cityItem.name}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
</div>
        <Input
          label='Postal Code'
          placeholder='Enter Postal Code'
          value={postalCode}
          onChange={e => setPostalCode(e.target.value)}
        />

        <div className='col-span-2 mt-6 flex justify-start'>
          <div className='flex items-center rounded-full bg-white px-4 py-2'>
            <Button
              className='rounded-full bg-[#012F53] px-6 py-2 text-white hover:bg-[#0a3356]'
              type='submit'
            >
              {loading
                ? isUpdate
                  ? 'Updating...'
                  : 'Creating...'
                : isUpdate
                  ? 'Update'
                  : 'Create'}
            </Button>
            <Button
              variant='ghost'
              className='mr-2 rounded-full bg-transparent text-blue-900 hover:bg-gray-100'
              type='button'
              onClick={handleCancel}
            >
              Cancel
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}