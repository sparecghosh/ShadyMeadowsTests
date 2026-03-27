package shadymeadows.booking;

import com.intuit.karate.junit5.Karate;

public class BookingRunnerTest {

    @Karate.Test
    Karate testBooking() {
        return Karate.run("booking").relativeTo(getClass());
    }
}