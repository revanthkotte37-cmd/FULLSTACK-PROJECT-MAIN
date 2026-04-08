import React, { useState, useEffect } from 'react';
import { Layout, DashboardCard, BarChartComponent, RecommendationBox } from '../../components';
import { Users, TrendingUp, BookOpen, Activity } from 'lucide-react';
import axios from 'axios';
import { recentActivities } from '../../data/dummyData';

export const TeacherDashboard = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:8081/api/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Failed to fetch students:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalStudents = students.length;
  const classAverage = students.length > 0
    ? (students.reduce((sum, s) => sum + s.overallPercentage, 0) / students.length).toFixed(1)
    : 0;

  const classes = [...new Set(students.map(s => s.schoolClass))];
  const activeClasses = classes.length;

  // Calculate subject averages
  const subjectMap = {};
  students.forEach(student => {
    student.subjects?.forEach(subject => {
      if (!subjectMap[subject.subject]) {
        subjectMap[subject.subject] = { total: 0, count: 0 };
      }
      subjectMap[subject.subject].total += subject.marks;
      subjectMap[subject.subject].count += 1;
    });
  });

  const chartData = Object.keys(subjectMap).map(subject => ({
    subject: subject.substring(0, 3),
    average: Math.round(subjectMap[subject].total / subjectMap[subject].count),
  }));

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's your performance overview</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <DashboardCard
            title="Total Students"
            value={totalStudents}
            icon={Users}
            color="blue"
            trend="+5 this month"
            trendDirection="up"
          />
          <DashboardCard
            title="Class Average"
            value={`${classAverage}%`}
            icon={TrendingUp}
            color="green"
            trend="+2% from last month"
            trendDirection="up"
          />
          <DashboardCard
            title="Active Classes"
            value={activeClasses}
            icon={BookOpen}
            color="yellow"
            subtitle={classes.join(', ')}
          />
          <DashboardCard
            title="Recent Activities"
            value="12"
            icon={Activity}
            color="purple"
            trend="Last 7 days"
            trendDirection="up"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BarChartComponent
            data={chartData}
            title="Subject-wise Performance"
            xKey="subject"
            yKey="average"
            color="#3b82f6"
          />

          {/* Recent Activity */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
            <div className="space-y-4">
              {recentActivities.slice(0, 4).map((activity) => (
                <div key={activity.id} className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl">{getActivityIcon(activity.type)}</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.student}</p>
                    <p className="text-xs text-gray-600">{activity.message || activity.subject}</p>
                    <p className="text-xs text-gray-400 mt-1">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <RecommendationBox
          title="Teaching Insights"
          recommendations={[
            'Focus on Mathematics improvement - 5 students scoring below 70%',
            'Schedule interventions for weak performing students',
            'Recognize top performers - Priya Sharma with 90% overall',
            'Attendance tracking needed for Amit Singh (65%)',
          ]}
        />
      </div>
    </Layout>
  );
};

function getActivityIcon(type) {
  switch (type) {
    case 'grade_updated':
      return '📝';
    case 'attendance_marked':
      return '✅';
    case 'student_added':
      return '➕';
    case 'report_generated':
      return '📊';
    default:
      return '📌';
  }
}
