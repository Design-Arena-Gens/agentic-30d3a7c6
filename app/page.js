'use client';
import { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('routine');

  const dailyRoutine = [
    { time: '5:30 AM', activity: 'Wake up', description: 'Early morning is best before Ahmedabad heat' },
    { time: '5:45 AM', activity: 'Hydration', description: 'Drink 2 glasses of warm water with lemon' },
    { time: '6:00 AM', activity: 'Morning Exercise', description: 'Yoga or 30-min walk in Sabarmati Riverfront/Law Garden' },
    { time: '7:00 AM', activity: 'Meditation', description: '10-15 minutes of pranayama and meditation' },
    { time: '7:30 AM', activity: 'Breakfast', description: 'See diet plan for details' },
    { time: '9:00 AM', activity: 'Work/Study', description: 'Stay hydrated, keep water bottle handy' },
    { time: '11:00 AM', activity: 'Mid-morning snack', description: 'Fresh fruit or nuts' },
    { time: '1:00 PM', activity: 'Lunch', description: 'See diet plan - main meal of the day' },
    { time: '2:00 PM', activity: 'Short rest', description: '15-20 min power nap optional' },
    { time: '4:00 PM', activity: 'Evening snack', description: 'Light healthy snack with herbal tea' },
    { time: '6:00 PM', activity: 'Evening Exercise', description: 'Gym/Sports/Walking after heat subsides' },
    { time: '7:30 PM', activity: 'Dinner', description: 'Light dinner - see diet plan' },
    { time: '9:00 PM', activity: 'Relaxation', description: 'Family time, reading, avoid screens' },
    { time: '10:00 PM', activity: 'Sleep preparation', description: 'Light stretching, prepare for bed' },
    { time: '10:30 PM', activity: 'Sleep', description: '7-8 hours essential for recovery' }
  ];

  const dietPlan = {
    breakfast: {
      title: 'Breakfast (7:30 AM)',
      options: [
        'Poha with vegetables and peanuts + Buttermilk',
        'Methi Thepla (2-3) with curd and pickle',
        'Dhokla (2-3 pieces) with green chutney',
        'Upma with vegetables + Fruit',
        'Moong dal chilla (2) with mint chutney',
        'Oats porridge with nuts and banana'
      ]
    },
    midMorning: {
      title: 'Mid-Morning Snack (11:00 AM)',
      options: [
        'Fresh seasonal fruit (papaya/banana/apple)',
        'Handful of mixed nuts and seeds',
        'Coconut water',
        'Buttermilk with roasted jeera'
      ]
    },
    lunch: {
      title: 'Lunch (1:00 PM)',
      items: [
        '2 Rotis (bajra/jowar/wheat) or 1 cup rice',
        '1 bowl dal (mung/toor/masoor)',
        '1 bowl vegetable curry (seasonal)',
        '1 bowl curd/raita',
        'Salad (cucumber, tomato, onion, carrot)',
        '1 small piece jaggery (gud)'
      ]
    },
    evening: {
      title: 'Evening Snack (4:00 PM)',
      options: [
        'Khakhra with tea',
        'Roasted chana/makhana',
        'Fruit chaat with chaat masala',
        'Herbal tea with whole grain biscuits',
        'Sprouts chaat'
      ]
    },
    dinner: {
      title: 'Dinner (7:30 PM)',
      items: [
        '2 Rotis (lighter than lunch)',
        '1 bowl dal or kadhi',
        '1 bowl light vegetable (avoid heavy curries)',
        'Salad',
        'Option: Khichdi with curd on some days'
      ]
    }
  };

  const healthTips = [
    {
      title: '🌡️ Beat Ahmedabad Heat',
      tips: [
        'Drink 3-4 liters of water daily (more in summer)',
        'Carry water bottle everywhere',
        'Avoid outdoor activities 12 PM - 4 PM in summer',
        'Wear light cotton clothes',
        'Use sunscreen SPF 30+'
      ]
    },
    {
      title: '🏃 Exercise Guidelines',
      tips: [
        'Best times: 6-8 AM or 6-8 PM',
        'Good locations: Sabarmati Riverfront, Law Garden, Kankaria Lakefront',
        'Join local gyms: Gold\'s Gym, Talwalkars, or community sports',
        'Try cricket/badminton in evening with friends',
        '30 minutes daily minimum'
      ]
    },
    {
      title: '🥗 Nutrition for Ahmedabad Climate',
      tips: [
        'Include cooling foods: curd, buttermilk, cucumber',
        'Avoid excessive fried items (though dhokla, khakhra are okay)',
        'Reduce heavy snacks like fafda-jalebi to once a week',
        'Seasonal vegetables are best and cheapest',
        'Stay away from too much street food'
      ]
    },
    {
      title: '😴 Sleep & Recovery',
      tips: [
        '7-8 hours essential',
        'Use AC/cooler wisely in summer',
        'Keep room dark and quiet',
        'Avoid heavy dinner',
        'No screens 1 hour before bed'
      ]
    },
    {
      title: '🧘 Mental Health',
      tips: [
        'Practice daily meditation/pranayama',
        'Manage work stress',
        'Stay connected with family and friends',
        'Visit parks/nature spots on weekends',
        'Pursue hobbies and interests'
      ]
    },
    {
      title: '🏥 Regular Check-ups',
      tips: [
        'Annual health check-up',
        'Monitor vitamin D levels (common deficiency)',
        'Stay updated with vaccinations',
        'Visit good hospitals: Apollo, Sterling, SAL',
        'Don\'t ignore persistent symptoms'
      ]
    }
  ];

  const weeklyPlan = [
    { day: 'Monday', focus: 'Cardio', exercise: 'Brisk walking/Jogging 30 min', special: 'Light dinner: Khichdi' },
    { day: 'Tuesday', focus: 'Strength', exercise: 'Bodyweight exercises or gym', special: 'Include paneer in lunch' },
    { day: 'Wednesday', focus: 'Flexibility', exercise: 'Yoga and stretching', special: 'Vegetable-heavy day' },
    { day: 'Thursday', focus: 'Cardio', exercise: 'Cycling or swimming', special: 'Dal-heavy meals' },
    { day: 'Friday', focus: 'Strength', exercise: 'Resistance training', special: 'Include sprouts' },
    { day: 'Saturday', focus: 'Sports', exercise: 'Cricket/Badminton/Tennis', special: 'Cheat meal allowed' },
    { day: 'Sunday', focus: 'Active rest', exercise: 'Light walk, family time', special: 'Prepare meal plan for week' }
  ];

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>🏃 Ahmedabad Health Routine & Diet Plan</h1>
        <p style={styles.subtitle}>Stay Healthy in the City of Flavor</p>
      </header>

      <div style={styles.tabs}>
        <button
          style={{...styles.tab, ...(activeTab === 'routine' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('routine')}
        >
          📅 Daily Routine
        </button>
        <button
          style={{...styles.tab, ...(activeTab === 'diet' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('diet')}
        >
          🍽️ Diet Plan
        </button>
        <button
          style={{...styles.tab, ...(activeTab === 'weekly' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('weekly')}
        >
          📆 Weekly Plan
        </button>
        <button
          style={{...styles.tab, ...(activeTab === 'tips' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('tips')}
        >
          💡 Health Tips
        </button>
      </div>

      <main style={styles.main}>
        {activeTab === 'routine' && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Daily Routine Schedule</h2>
            <div style={styles.timeline}>
              {dailyRoutine.map((item, index) => (
                <div key={index} style={styles.timelineItem}>
                  <div style={styles.timelineDot}></div>
                  <div style={styles.timelineContent}>
                    <div style={styles.time}>{item.time}</div>
                    <div style={styles.activity}>{item.activity}</div>
                    <div style={styles.description}>{item.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'diet' && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Complete Diet Plan</h2>

            <div style={styles.mealCard}>
              <h3 style={styles.mealTitle}>{dietPlan.breakfast.title}</h3>
              <p style={styles.mealSubtitle}>Choose one option:</p>
              <ul style={styles.list}>
                {dietPlan.breakfast.options.map((option, i) => (
                  <li key={i} style={styles.listItem}>{option}</li>
                ))}
              </ul>
            </div>

            <div style={styles.mealCard}>
              <h3 style={styles.mealTitle}>{dietPlan.midMorning.title}</h3>
              <p style={styles.mealSubtitle}>Healthy options:</p>
              <ul style={styles.list}>
                {dietPlan.midMorning.options.map((option, i) => (
                  <li key={i} style={styles.listItem}>{option}</li>
                ))}
              </ul>
            </div>

            <div style={styles.mealCard}>
              <h3 style={styles.mealTitle}>{dietPlan.lunch.title}</h3>
              <p style={styles.mealSubtitle}>Complete thali:</p>
              <ul style={styles.list}>
                {dietPlan.lunch.items.map((item, i) => (
                  <li key={i} style={styles.listItem}>{item}</li>
                ))}
              </ul>
            </div>

            <div style={styles.mealCard}>
              <h3 style={styles.mealTitle}>{dietPlan.evening.title}</h3>
              <p style={styles.mealSubtitle}>Light and healthy:</p>
              <ul style={styles.list}>
                {dietPlan.evening.options.map((option, i) => (
                  <li key={i} style={styles.listItem}>{option}</li>
                ))}
              </ul>
            </div>

            <div style={styles.mealCard}>
              <h3 style={styles.mealTitle}>{dietPlan.dinner.title}</h3>
              <p style={styles.mealSubtitle}>Light and early:</p>
              <ul style={styles.list}>
                {dietPlan.dinner.items.map((item, i) => (
                  <li key={i} style={styles.listItem}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'weekly' && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Weekly Exercise & Meal Plan</h2>
            <div style={styles.weeklyGrid}>
              {weeklyPlan.map((day, index) => (
                <div key={index} style={styles.dayCard}>
                  <h3 style={styles.dayTitle}>{day.day}</h3>
                  <div style={styles.focusBadge}>{day.focus}</div>
                  <div style={styles.dayDetail}>
                    <strong>Exercise:</strong> {day.exercise}
                  </div>
                  <div style={styles.dayDetail}>
                    <strong>Special:</strong> {day.special}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'tips' && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Health Tips for Ahmedabad</h2>
            {healthTips.map((category, index) => (
              <div key={index} style={styles.tipCard}>
                <h3 style={styles.tipTitle}>{category.title}</h3>
                <ul style={styles.list}>
                  {category.tips.map((tip, i) => (
                    <li key={i} style={styles.listItem}>{tip}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer style={styles.footer}>
        <p>💪 Stay consistent, stay healthy! Ahmedabad nu amdavad!</p>
        <p style={styles.disclaimer}>Consult healthcare professionals before major diet/exercise changes</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  header: {
    textAlign: 'center',
    padding: '40px 20px',
    color: 'white',
  },
  title: {
    fontSize: '2.5rem',
    margin: '0 0 10px 0',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: '1.2rem',
    opacity: 0.9,
    margin: 0,
  },
  tabs: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    padding: '20px',
    flexWrap: 'wrap',
  },
  tab: {
    padding: '12px 24px',
    fontSize: '16px',
    border: 'none',
    borderRadius: '25px',
    background: 'rgba(255, 255, 255, 0.2)',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s',
    fontWeight: '500',
  },
  activeTab: {
    background: 'white',
    color: '#667eea',
    fontWeight: 'bold',
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  },
  section: {
    background: 'white',
    borderRadius: '20px',
    padding: '30px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    fontSize: '2rem',
    color: '#333',
    marginBottom: '30px',
    textAlign: 'center',
  },
  timeline: {
    position: 'relative',
    paddingLeft: '30px',
  },
  timelineItem: {
    position: 'relative',
    marginBottom: '25px',
    paddingLeft: '30px',
  },
  timelineDot: {
    position: 'absolute',
    left: '-6px',
    top: '5px',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    background: '#667eea',
    border: '3px solid white',
    boxShadow: '0 0 0 2px #667eea',
  },
  timelineContent: {
    background: '#f8f9fa',
    padding: '15px',
    borderRadius: '10px',
  },
  time: {
    fontWeight: 'bold',
    color: '#667eea',
    fontSize: '14px',
  },
  activity: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
    margin: '5px 0',
  },
  description: {
    color: '#666',
    fontSize: '14px',
  },
  mealCard: {
    background: '#f8f9fa',
    padding: '20px',
    borderRadius: '15px',
    marginBottom: '20px',
    border: '2px solid #e9ecef',
  },
  mealTitle: {
    color: '#667eea',
    fontSize: '1.5rem',
    marginBottom: '10px',
  },
  mealSubtitle: {
    color: '#666',
    fontStyle: 'italic',
    marginBottom: '10px',
  },
  list: {
    listStyle: 'none',
    padding: 0,
  },
  listItem: {
    padding: '8px 0',
    paddingLeft: '25px',
    position: 'relative',
    color: '#333',
    '::before': {
      content: '✓',
      position: 'absolute',
      left: 0,
      color: '#667eea',
    },
  },
  weeklyGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px',
  },
  dayCard: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    borderRadius: '15px',
    color: 'white',
  },
  dayTitle: {
    fontSize: '1.5rem',
    marginBottom: '10px',
  },
  focusBadge: {
    background: 'rgba(255, 255, 255, 0.3)',
    padding: '5px 15px',
    borderRadius: '20px',
    display: 'inline-block',
    fontSize: '14px',
    marginBottom: '15px',
  },
  dayDetail: {
    marginBottom: '10px',
    lineHeight: '1.6',
  },
  tipCard: {
    background: '#f8f9fa',
    padding: '20px',
    borderRadius: '15px',
    marginBottom: '20px',
  },
  tipTitle: {
    fontSize: '1.3rem',
    color: '#333',
    marginBottom: '15px',
  },
  footer: {
    textAlign: 'center',
    padding: '30px 20px',
    color: 'white',
  },
  disclaimer: {
    fontSize: '12px',
    opacity: 0.8,
    marginTop: '10px',
  },
};
