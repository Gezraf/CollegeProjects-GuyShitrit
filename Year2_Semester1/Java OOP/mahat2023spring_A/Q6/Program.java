public class Program {
    public static int count(Sport[] s) {
        int num = 0;
        for (int i = 0; i < s.length; i++) {
            if (s[i] instanceof IGroup && s[i] instanceof IHall) {
                num++;
            }
        }
        return num;
    }
}
