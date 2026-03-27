package shadymeadows.room;

import com.intuit.karate.junit5.Karate;

public class RoomRunnerTest {

    @Karate.Test
    Karate testRoom() {
        return Karate.run("room").relativeTo(getClass());
    }
}