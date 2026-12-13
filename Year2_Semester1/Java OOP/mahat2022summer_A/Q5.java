import java.util.ArrayList;

class Pyramid {
    private ArrayList<Clown> clowns;

    public Pyramid() {
        clowns = new ArrayList<Clown>();
    }

    public boolean isStable() {
        for (int i = 1; i < clowns.size(); i++)
            if (clowns.get(i).getWeight() > clowns.get(i - 1).getWeight())
                return false;
        return true;
    }

    public boolean addClown(Clown c) {
        if (!isStable())
            return false;
        if (clowns.size() > 0 && c.getWeight() > clowns.get(clowns.size() - 1).getWeight())
            return false;
        clowns.add(c);
        return true;
    }
}
