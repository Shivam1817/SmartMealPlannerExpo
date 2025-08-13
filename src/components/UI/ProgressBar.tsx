import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ProgressBarProps {
  current: number;
  target: number;
  label: string;
  color?: string;
  showPercentage?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  target,
  label,
  color = '#4F46E5', // primary-500
  showPercentage = true,
}) => {
  const percentage = Math.min((current / target) * 100, 100);

  return (
    <View style={styles.container}>
      <View style={styles.labelContainer}>
        <Text style={styles.label}>{label}</Text>
        {showPercentage && (
          <Text style={styles.percentageText}>
            {current.toFixed(0)}/{target.toFixed(0)}
          </Text>
        )}
      </View>
      <View style={styles.progressBarBackground}>
        <View
          style={[
            styles.progressBarFill,
            { width: `${percentage}%`, backgroundColor: color },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#D1D5DB', // gray-300
  },
  percentageText: {
    fontSize: 14,
    color: '#9CA3AF', // gray-400
  },
  progressBarBackground: {
    width: '100%',
    height: 8,
    backgroundColor: '#374151', // gray-700
    borderRadius: 4,
  },
  progressBarFill: {
    height: 8,
    borderRadius: 4,
  },
});
