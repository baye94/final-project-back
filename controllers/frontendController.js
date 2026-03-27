import Reservation from '../models/Reservation.js';
import Catering from '../models/Catering.js';
import Order from '../models/Order.js';
import Menu from '../models/Menu.js';

export const createReservation = async (req, res) => {
    try {
        const reservation = await Reservation.create(req.body);
        res.status(201).json({ message: 'Reservation confirmed successfully!', data: reservation });
    } catch (error) {
        res.status(400).json({ message: 'Failed to create reservation', error: error.message });
    }
};

export const createCateringRequest = async (req, res) => {
    try {
        const catering = await Catering.create(req.body);
        res.status(201).json({ message: 'Catering request submitted successfully!', data: catering });
    } catch (error) {
        res.status(400).json({ message: 'Failed to submit catering request', error: error.message });
    }
};

export const createOrder = async (req, res) => {
    try {
        const order = await Order.create(req.body);
        res.status(201).json({ message: 'Order placed successfully!', data: order });
    } catch (error) {
        res.status(400).json({ message: 'Failed to place order', error: error.message });
    }
};

export const getMenuItems = async (req, res) => {
    try {
        const menuItems = await Menu.find({});
        res.status(200).json(menuItems);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch menu', error: error.message });
    }
};
