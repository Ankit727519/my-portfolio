import java.util.*;

public interface miniproject {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int myNumber = (int) (Math.random() * 100);
        int userNumber = 0;
        do {
            System.out.println("Guess my number");
            userNumber = sc.nextInt();
            if (userNumber == myNumber) {
                System.out.println("WOOH .. CORRECT NUMBER....");
                break;
            } else if (userNumber > myNumber) {
                System.out.println("Your Number is Large");
            } else {
                System.out.println("Your Number is Small");
            }
        } while (userNumber >= 0);
        System.out.println("My Number was:");
        System.out.println(myNumber);
        sc.close();
    }
}
