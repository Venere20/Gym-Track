import useGymTracker from './hooks/useGymTracker';
import HomeScreen from './screens/HomeScreen';
import TemplatesScreen from './screens/TemplatesScreen';
import HistoryScreen from './screens/HistoryScreen';
import AnalyticsScreen from './screens/AnalyticsScreen';
import SettingsScreen from './screens/SettingsScreen';
import WorkoutScreen from './screens/WorkoutScreen';
import ExercisesScreen from './screens/ExercisesScreen';
import TimerPresetsScreen from './screens/TimerPresetsScreen';
import BodyStatsScreen from './screens/BodyStatsScreen';

export default function GymTracker() {
  const {
    screen,
    setScreen,
    workouts,
    templates,
    timerPresets,
    bodyStats,
    saveBodyStats,
    currentWorkout,
    selectedCategory,
    searchQuery,
    filterEquipment,
    timerOpen,
    timerDuration,
    calcOpen,
    units,
    templateName,
    setTemplateName,
    templateDesc,
    setTemplateDesc,
    showSaveTemplate,
    setShowSaveTemplate,
    showAddTimer,
    setShowAddTimer,
    newTimerName,
    setNewTimerName,
    newTimerDuration,
    setNewTimerDuration,
    setCurrentWorkout,
    setSelectedCategory,
    setSearchQuery,
    setFilterEquipment,
    setTimerOpen,
    setTimerDuration,
    setCalcOpen,
    setUnits,
    addExerciseToWorkout,
    addSetToExercise,
    getLastSetForExercise,
    saveCurrentWorkoutAsTemplate,
    createTemplate,
    loadTemplate,
    deleteTemplate,
    finishWorkout,
    deleteWorkout,
    addTimerPreset,
    deleteTimerPreset,
    clearAllData,
    filteredExercises,
    getEquipmentOptions,
  } = useGymTracker();

  switch (screen) {
    case 'home':
      return (
        <HomeScreen
          workouts={workouts}
          templates={templates}
          setScreen={setScreen}
          setCurrentWorkout={setCurrentWorkout}
          loadTemplate={loadTemplate}
          deleteWorkout={deleteWorkout}
        />
      );

    case 'templates':
      return (
        <TemplatesScreen
          templates={templates}
          setScreen={setScreen}
          createTemplate={createTemplate}
          deleteTemplate={deleteTemplate}
          loadTemplate={loadTemplate}
        />
      );

    case 'history':
      return <HistoryScreen workouts={workouts} setScreen={setScreen} deleteWorkout={deleteWorkout} />;

    case 'analytics':
      return <AnalyticsScreen workouts={workouts} setScreen={setScreen} calcOpen={calcOpen} setCalcOpen={setCalcOpen} />;

    case 'settings':
      return (
        <SettingsScreen
          setScreen={setScreen}
          clearAllData={clearAllData}
          units={units}
          setUnits={setUnits}
          timerDuration={timerDuration}
          setTimerDuration={setTimerDuration}
        />
      );

    case 'workout':
      if (!currentWorkout) return null;
      return (
        <WorkoutScreen
          currentWorkout={currentWorkout}
          setScreen={setScreen}
          addSetToExercise={addSetToExercise}
          getLastSetForExercise={getLastSetForExercise}
          finishWorkout={finishWorkout}
          showSaveTemplate={showSaveTemplate}
          setShowSaveTemplate={setShowSaveTemplate}
          templateName={templateName}
          setTemplateName={setTemplateName}
          templateDesc={templateDesc}
          setTemplateDesc={setTemplateDesc}
          saveCurrentWorkoutAsTemplate={saveCurrentWorkoutAsTemplate}
          timerOpen={timerOpen}
          setTimerOpen={setTimerOpen}
          timerDuration={timerDuration}
        />
      );

    case 'exercises':
      return (
        <ExercisesScreen
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filterEquipment={filterEquipment}
          setFilterEquipment={setFilterEquipment}
          filteredExercises={filteredExercises}
          equipmentOptions={getEquipmentOptions}
          setScreen={setScreen}
          addExerciseToWorkout={addExerciseToWorkout}
        />
      );

    case 'timer-presets':
      return (
        <TimerPresetsScreen
          timerPresets={timerPresets}
          setScreen={setScreen}
          setTimerDuration={setTimerDuration}
          deleteTimerPreset={deleteTimerPreset}
          addTimerPreset={addTimerPreset}
          showAddTimer={showAddTimer}
          setShowAddTimer={setShowAddTimer}
          newTimerName={newTimerName}
          setNewTimerName={setNewTimerName}
          newTimerDuration={newTimerDuration}
          setNewTimerDuration={setNewTimerDuration}
        />
      );

    case 'body-stats':
      return <BodyStatsScreen bodyStats={bodyStats} setScreen={setScreen} saveBodyStats={saveBodyStats} />;

    default:
      return null;
  }
}
