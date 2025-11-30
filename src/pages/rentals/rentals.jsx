import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Table } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { fetchReservations, fetchCars, fetchLocations, fetchBrands, fetchModels } from "../../hooks/useFetchData";
import { loadingContent } from "../../components/general/general-components";
import { FaCalendarAlt, FaCar, FaCheckCircle, FaTimesCircle, FaSort, FaSync, FaHistory, FaArrowLeft } from "react-icons/fa";

const RentalsManagement = () => {
    const user = useSelector(({ UserSlice }) => UserSlice.user);
    const navigate = useNavigate();
    
    const [isLoading, setIsLoading] = useState(true);
    const [reservations, setReservations] = useState([]);
    const [cars, setCars] = useState(null);
    const [locations, setLocations] = useState(null);
    const [brands, setBrands] = useState(null);
    const [models, setModels] = useState(null);
    
    const [sortOption, setSortOption] = useState('date'); // day, date, month, week
    const [filteredReservations, setFilteredReservations] = useState([]);
    
    // Add status field to reservations if it doesn't exist
    const addStatusToReservations = (reservations) => {
        return reservations.map(reservation => ({
            ...reservation,
            status: reservation.status || 'reserved' // Default to 'reserved' if no status
        }));
    };
    
    // Refresh data function
    const refreshData = async () => {
        setIsLoading(true);
        try {
            const [reservationsData, carsData, locationsData, brandsData, modelsData] = await Promise.all([
                fetchReservations(), // Fetch all reservations for admin
                fetchCars(),
                fetchLocations(),
                fetchBrands(),
                fetchModels()
            ]);
            
            const reservationsWithStatus = addStatusToReservations(reservationsData || []);
            
            setReservations(reservationsWithStatus);
            setCars(carsData);
            setLocations(locationsData);
            setBrands(brandsData);
            setModels(modelsData);
            setIsLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error);
            setIsLoading(false);
        }
    };
    
    // Initial data load
    useEffect(() => {
        refreshData();
    }, []);
    
    // Sort reservations when data or sort option changes
    useEffect(() => {
        if (reservations.length > 0 && cars && locations && brands && models) {
            let sorted = [...reservations];
            
            switch (sortOption) {
                case 'day':
                    // Sort by day of the week
                    sorted.sort((a, b) => {
                        const dayA = new Date(a.startDate).getDay();
                        const dayB = new Date(b.startDate).getDay();
                        return dayA - dayB;
                    });
                    break;
                    
                case 'date':
                    // Sort by date (default)
                    sorted.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
                    break;
                    
                case 'month':
                    // Sort by month
                    sorted.sort((a, b) => {
                        const monthA = new Date(a.startDate).getMonth();
                        const monthB = new Date(b.startDate).getMonth();
                        return monthA - monthB;
                    });
                    break;
                    
                case 'week':
                    // Sort by week number
                    sorted.sort((a, b) => {
                        const dateA = new Date(a.startDate);
                        const dateB = new Date(b.startDate);
                        const weekA = Math.ceil((((dateA - new Date(dateA.getFullYear(), 0, 1)) / 86400000) + new Date(dateA.getFullYear(), 0, 1).getDay() + 1) / 7);
                        const weekB = Math.ceil((((dateB - new Date(dateB.getFullYear(), 0, 1)) / 86400000) + new Date(dateB.getFullYear(), 0, 1).getDay() + 1) / 7);
                        return weekA - weekB;
                    });
                    break;
                    
                default:
                    break;
            }
            
            setFilteredReservations(sorted);
        }
    }, [reservations, cars, locations, brands, models, sortOption]);
    
    const getStatusIcon = (status) => {
        switch (status) {
            case 'reserved':
                return <FaCheckCircle className="text-success" />;
            case 'cancelled':
                return <FaTimesCircle className="text-danger" />;
            default:
                return <FaCalendarAlt className="text-warning" />;
        }
    };
    
    const getStatusText = (status) => {
        switch (status) {
            case 'reserved':
                return 'Reserved';
            case 'cancelled':
                return 'Cancelled';
            default:
                return 'Pending';
        }
    };
    
    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };
    
    const getDayOfWeek = (dateString) => {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        return days[new Date(dateString).getDay()];
    };
    
    const getWeekNumber = (dateString) => {
        const date = new Date(dateString);
        const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
        const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
        return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
    };
    
    return (
        <div id="rentals-management">
            <Container className="py-4">
                <Row className="mb-5">
                    <Col>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <Button variant="outline-secondary" onClick={() => navigate(-1)}>
                                <FaArrowLeft /> Back
                            </Button>
                            <div className="text-center flex-grow-1">
                                <h1 className="fs-1 text-uppercase mb-0">Rentals Management</h1>
                                <p className="text-muted mb-0">View and manage all car reservations</p>
                            </div>
                            <div style={{ width: '100px' }}></div> {/* Spacer for alignment */}
                        </div>
                    </Col>
                </Row>
                
                <Row className="mb-3">
                    <Col className="text-center">
                        <Button variant="outline-primary" onClick={refreshData}>
                            <FaHistory /> History
                        </Button>
                    </Col>
                </Row>
                
                {user.email ? (
                    <>
                        {/* Sorting Controls */}
                        <Row className="mb-4">
                            <Col md={6}>
                                <h3>Reservation Overview</h3>
                            </Col>
                            <Col md={6} className="d-flex justify-content-end">
                                <Form.Group controlId="sortOptions">
                                    <Form.Label className="me-2"><FaSort /> Sort By:</Form.Label>
                                    <Form.Select 
                                        value={sortOption} 
                                        onChange={(e) => setSortOption(e.target.value)}
                                        style={{ width: 'auto', display: 'inline-block' }}
                                    >
                                        <option value="day">Day of Week</option>
                                        <option value="date">Date</option>
                                        <option value="month">Month</option>
                                        <option value="week">Week</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>
                        
                        {/* Summary Cards */}
                        <Row className="mb-4">
                            <Col md={3}>
                                <Card className="text-center">
                                    <Card.Body>
                                        <Card.Title><FaCar className="text-primary" /> Total Reservations</Card.Title>
                                        <Card.Text className="fs-3">{reservations.length}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col md={3}>
                                <Card className="text-center">
                                    <Card.Body>
                                        <Card.Title><FaCheckCircle className="text-success" /> Active</Card.Title>
                                        <Card.Text className="fs-3">
                                            {reservations.filter(r => r.status !== 'cancelled').length}
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col md={3}>
                                <Card className="text-center">
                                    <Card.Body>
                                        <Card.Title><FaTimesCircle className="text-danger" /> Cancelled</Card.Title>
                                        <Card.Text className="fs-3">
                                            {reservations.filter(r => r.status === 'cancelled').length}
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col md={3}>
                                <Card className="text-center">
                                    <Card.Body>
                                        <Card.Title><FaCalendarAlt className="text-warning" /> This Week</Card.Title>
                                        <Card.Text className="fs-3">
                                            {reservations.filter(r => {
                                                const reservationWeek = getWeekNumber(r.startDate);
                                                const currentDate = new Date();
                                                const currentWeek = getWeekNumber(currentDate.toISOString());
                                                return reservationWeek === currentWeek;
                                            }).length}
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                        
                        {/* Reservations Table */}
                        {!isLoading ? (
                            filteredReservations && filteredReservations.length > 0 ? (
                                <Row>
                                    <Col>
                                        <Card>
                                            <Card.Header>
                                                <h4 className="mb-0">Reservation Details</h4>
                                            </Card.Header>
                                            <Card.Body>
                                                <div className="table-responsive">
                                                    <Table striped bordered hover>
                                                        <thead>
                                                            <tr>
                                                                <th>Car</th>
                                                                <th>Customer</th>
                                                                <th>Pick-up Location</th>
                                                                <th>Drop-off Location</th>
                                                                <th>Start Date</th>
                                                                <th>End Date</th>
                                                                <th>Status</th>
                                                                <th>Actions</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {filteredReservations.map((reservation) => (
                                                                <tr key={reservation.documentId}>
                                                                    <td>
                                                                        {cars && brands && models && (
                                                                            <>
                                                                                <strong>{brands[cars[reservation.carId]?.brandId]}</strong><br />
                                                                                {Object.values(models).find(modelObj => modelObj.brandId === cars[reservation.carId]?.brandId)?.models[cars[reservation.carId]?.modelId]}
                                                                            </>
                                                                        )}
                                                                    </td>
                                                                    <td>{reservation.customerEmail}</td>
                                                                    <td>
                                                                        {locations && locations[reservation.pickupLocation]}
                                                                    </td>
                                                                    <td>
                                                                        {locations && locations[reservation.dropoffLocation]}
                                                                    </td>
                                                                    <td>
                                                                        {formatDate(reservation.startDate)}<br />
                                                                        <small className="text-muted">{getDayOfWeek(reservation.startDate)}</small>
                                                                    </td>
                                                                    <td>{formatDate(reservation.endDate)}</td>
                                                                    <td>
                                                                        {getStatusIcon(reservation.status)} {getStatusText(reservation.status)}
                                                                    </td>
                                                                    <td>
                                                                        <Button 
                                                                            size="sm" 
                                                                            variant={reservation.status === 'cancelled' ? "success" : "danger"}
                                                                            onClick={async () => {
                                                                                // Handle status change
                                                                                const updatedReservations = reservations.map(r => 
                                                                                    r.documentId === reservation.documentId 
                                                                                        ? {...r, status: r.status === 'cancelled' ? 'reserved' : 'cancelled'} 
                                                                                        : r
                                                                                );
                                                                                setReservations(updatedReservations);
                                                                                
                                                                                // Save to localStorage
                                                                                const savedReservations = localStorage.getItem('reservations');
                                                                                let allReservations = savedReservations ? JSON.parse(savedReservations) : [];
                                                                                
                                                                                // Update the specific reservation
                                                                                const updatedStorageReservations = allReservations.map(r => 
                                                                                    r.documentId === reservation.documentId 
                                                                                        ? {...r, status: r.status === 'cancelled' ? 'reserved' : 'cancelled'} 
                                                                                        : r
                                                                                );
                                                                                
                                                                                localStorage.setItem('reservations', JSON.stringify(updatedStorageReservations));
                                                                            }}
                                                                        >
                                                                            {reservation.status === 'cancelled' ? 'Restore' : 'Cancel'}
                                                                        </Button>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </Table>
                                                </div>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                </Row>
                            ) : (
                                <Row>
                                    <Col>
                                        <Card className="text-center p-5">
                                            <p className="fs-4 mb-5">No reservations found!</p>
                                            <Link to="/vehicles">
                                                <Button variant="secondary" size="lg" className="primary-bg-color border-0">
                                                    Browse Vehicles
                                                </Button>
                                            </Link>
                                        </Card>
                                    </Col>
                                </Row>
                            )
                        ) : (
                            loadingContent
                        )}
                    </>
                ) : (
                    <Row>
                        <Col>
                            <Card className="text-center p-5">
                                <p className="fs-4 mb-5">Please log in to view rentals management.</p>
                                <Link to="/login">
                                    <Button variant="primary" size="lg">
                                        Login
                                    </Button>
                                </Link>
                            </Card>
                        </Col>
                    </Row>
                )}
            </Container>
        </div>
    );
};

export default RentalsManagement;