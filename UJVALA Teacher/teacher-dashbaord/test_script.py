from playwright.sync_api import sync_playwright

def run_cuj(page):
    page.goto("http://localhost:3000/performance")
    page.wait_for_timeout(2000)
    page.screenshot(path="/tmp/verification_performance.png")

    page.goto("http://localhost:3000/queries")
    page.wait_for_timeout(2000)
    page.screenshot(path="/tmp/verification_queries.png")

    page.goto("http://localhost:3000/analytics")
    page.wait_for_timeout(2000)
    page.screenshot(path="/tmp/verification_analytics.png")

    page.goto("http://localhost:3000/assignments")
    page.wait_for_timeout(2000)
    page.screenshot(path="/tmp/verification_assignments.png")

    page.goto("http://localhost:3000/notifications")
    page.wait_for_timeout(2000)
    page.screenshot(path="/tmp/verification_notifications.png")

    page.wait_for_timeout(1000)

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            record_video_dir="/tmp/videos",
            viewport={'width': 1280, 'height': 800}
        )
        page = context.new_page()
        try:
            run_cuj(page)
        finally:
            context.close()
            browser.close()
