from playwright.sync_api import sync_playwright
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        file_path = os.path.abspath('index.html')
        page.goto(f'file://{file_path}')

        # 1. Verify Character List and go to Create Character screen
        page.screenshot(path='jules-scratch/verification/01_character_list.png')
        page.locator('#character-list-screen .fab').click()
        page.wait_for_selector('#create-character-screen', state='visible')

        # 2. Verify Create Character screen and create a new character
        page.screenshot(path='jules-scratch/verification/02_create_character.png')
        page.locator('#name').fill('Test Character')
        page.locator('#class').fill('Test Class')
        page.locator('#level').fill('1')
        page.locator('#system').fill('Test System')
        page.locator('#create-character-form button[type="submit"]').click()
        page.wait_for_selector('#character-list-screen', state='visible')
        page.screenshot(path='jules-scratch/verification/03_character_list_after_creation.png')

        # 3. Go to Character Sheet
        page.locator('.character-item').last.click()
        page.wait_for_selector('#character-sheet-screen', state='visible')
        page.screenshot(path='jules-scratch/verification/04_character_sheet.png')

        # 4. Go to Dice Roller
        page.locator('.fab-dice').click()
        page.wait_for_selector('#dice-roller-screen', state='visible')
        page.screenshot(path='jules-scratch/verification/05_dice_roller.png')

        # 5. Roll some dice
        page.locator('.dice-button[data-type="d6"]').click()
        page.locator('.dice-button[data-type="d8"]').click()
        page.locator('.roll-button').click()
        page.screenshot(path='jules-scratch/verification/06_dice_roller_result.png')

        browser.close()

if __name__ == '__main__':
    run()
