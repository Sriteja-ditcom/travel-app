import Hotel from '../models/Hotel.js';

export const searchHotels = async (req, res) => {
  try {
    const { city, checkInDate, checkOutDate, guests, minPrice, maxPrice, rating } = req.query;

    // Build filter
    const filter = {};

    if (city) {
      filter['location.city'] = { $regex: city, $options: 'i' };
    }

    if (minPrice || maxPrice) {
      filter.pricePerNight = {};
      if (minPrice) filter.pricePerNight.$gte = parseInt(minPrice);
      if (maxPrice) filter.pricePerNight.$lte = parseInt(maxPrice);
    }

    if (rating) {
      filter.rating = { $gte: parseFloat(rating) };
    }

    const hotels = await Hotel.find(filter)
      .sort({ rating: -1, reviewCount: -1 })
      .limit(50);

    res.json({
      success: true,
      count: hotels.length,
      data: hotels,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getHotelById = async (req, res) => {
  try {
    const { id } = req.params;

    const hotel = await Hotel.findById(id).populate('reviews');

    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    res.json({ success: true, data: hotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getFeaturedHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find({ featured: true })
      .sort({ rating: -1 })
      .limit(12);

    res.json({ success: true, data: hotels });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getHotelsByLocation = async (req, res) => {
  try {
    const { city } = req.params;

    const hotels = await Hotel.find({ 'location.city': { $regex: city, $options: 'i' } })
      .sort({ rating: -1 })
      .limit(30);

    res.json({ success: true, count: hotels.length, data: hotels });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addHotel = async (req, res) => {
  try {
    const hotel = await Hotel.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Hotel added successfully',
      data: hotel,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateHotel = async (req, res) => {
  try {
    const { id } = req.params;

    const hotel = await Hotel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    res.json({ success: true, message: 'Hotel updated', data: hotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteHotel = async (req, res) => {
  try {
    const { id } = req.params;

    const hotel = await Hotel.findByIdAndDelete(id);

    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    res.json({ success: true, message: 'Hotel deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
