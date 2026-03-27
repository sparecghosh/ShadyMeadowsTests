package shadymeadows.branding;

import com.intuit.karate.junit5.Karate;

public class BrandingRunnerTest {

    @Karate.Test
    Karate testBranding() {
        return Karate.run("branding").relativeTo(getClass());
    }
}