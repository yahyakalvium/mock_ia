import React from 'react';
import Header from './components/Header';
import EventDetails from './components/EventDetails';
import Speakers from './components/Speakers';
import Schedule from './components/Schedule';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

const App = () => (
  <div>
    <Header />
    <EventDetails />
    <Speakers />
    <Schedule />
    <CallToAction />
    <Footer />
  </div>
);

export default App;
