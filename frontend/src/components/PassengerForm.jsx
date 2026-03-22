import React from 'react';
import { useForm } from 'react-hook-form';
import { HiUser, HiIdentification, HiCalendar, HiMail, HiPhone } from 'react-icons/hi';

const PassengerForm = ({ index, onSubmit, defaultValues = {}, onChange }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({ defaultValues, mode: 'onChange' });

  // Watch all fields and call onChange
  React.useEffect(() => {
    const subscription = watch((data) => {
      onChange?.(index, data);
    });
    return () => subscription.unsubscribe();
  }, [watch, onChange, index]);

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <HiUser className="w-5 h-5 mr-2 text-sky-600" />
        Passenger {index + 1}
      </h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title *
            </label>
            <select
              {...register('title', { required: 'Title is required' })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            >
              <option value="">Select</option>
              <option value="MR">Mr</option>
              <option value="MS">Ms</option>
              <option value="MRS">Mrs</option>
              <option value="MASTER">Master</option>
              <option value="MISS">Miss</option>
            </select>
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
            )}
          </div>

          {/* Passenger Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Passenger Type *
            </label>
            <select
              {...register('passengerType', { required: 'Passenger type is required' })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            >
              <option value="ADULT">Adult (12+ years)</option>
              <option value="CHILD">Child (2-11 years)</option>
              <option value="INFANT">Infant (under 2 years)</option>
            </select>
            {errors.passengerType && (
              <p className="text-red-500 text-sm mt-1">{errors.passengerType.message}</p>
            )}
          </div>

          {/* First Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name *
            </label>
            <input
              type="text"
              {...register('firstName', {
                required: 'First name is required',
                minLength: { value: 2, message: 'At least 2 characters' },
              })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
              placeholder="As per ID"
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Name *
            </label>
            <input
              type="text"
              {...register('lastName', {
                required: 'Last name is required',
                minLength: { value: 2, message: 'At least 2 characters' },
              })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
              placeholder="As per ID"
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>
            )}
          </div>

          {/* Date of Birth */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <HiCalendar className="inline w-4 h-4 mr-1" />
              Date of Birth *
            </label>
            <input
              type="date"
              {...register('dateOfBirth', { required: 'Date of birth is required' })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            />
            {errors.dateOfBirth && (
              <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth.message}</p>
            )}
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gender *
            </label>
            <select
              {...register('gender', { required: 'Gender is required' })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            >
              <option value="">Select</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
            {errors.gender && (
              <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <HiMail className="inline w-4 h-4 mr-1" />
              Email
            </label>
            <input
              type="email"
              {...register('email', {
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
              placeholder="email@example.com"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <HiPhone className="inline w-4 h-4 mr-1" />
              Phone
            </label>
            <input
              type="tel"
              {...register('phone')}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
              placeholder="+91 9876543210"
            />
          </div>

          {/* Passport Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <HiIdentification className="inline w-4 h-4 mr-1" />
              Passport Number
            </label>
            <input
              type="text"
              {...register('passportNumber')}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
              placeholder="Optional for domestic"
            />
          </div>

          {/* Nationality */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nationality
            </label>
            <input
              type="text"
              {...register('nationality')}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
              placeholder="Indian"
              defaultValue="Indian"
            />
          </div>
        </div>

        {/* Special Requests */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Special Requests
          </label>
          <textarea
            {...register('specialRequests')}
            rows={2}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            placeholder="Meal preferences, wheelchair assistance, etc."
          />
        </div>
      </form>
    </div>
  );
};

export default PassengerForm;
