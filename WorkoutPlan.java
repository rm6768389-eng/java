 public class WorkoutPlan {

    public static String getWorkout(String goal) {
        switch (goal.toLowerCase()) {
            case "weight loss":
                return "Do 20 min cardio + 15 min yoga daily";
            case "muscle gain":
                return "Do 3 sets push-ups, 3 sets squats, 20 min weight training";
            case "flexibility":
                return "Do 30 min yoga + stretching exercises";
            default:
                return "Walk 30 min daily + basic stretching";
        }
    }
}
 
    

