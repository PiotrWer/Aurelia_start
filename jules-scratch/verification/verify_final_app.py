from playwright.sync_api import sync_playwright
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        file_path = os.path.abspath('index.html')
        page.goto(f'file://{file_path}')

        # 1. Create a new character
        page.locator('#character-list-screen .fab').click()
        page.locator('#name').fill('Final Test')
        page.locator('#class').fill('Warrior')
        page.locator('#level').fill('5')
        page.locator('#system').fill('Genesys')
        page.locator('#create-character-form button[type="submit"]').click()
        page.wait_for_selector('#character-list-screen', state='visible')
        page.screenshot(path='jules-scratch/verification/01_list_after_create.png')

        # 2. Go to the new character's sheet and then to the dice roller
        page.locator('.character-item:has-text("Final Test")').click()
        page.wait_for_selector('#character-sheet-screen', state='visible')
        page.screenshot(path='jules-scratch/verification/02_character_sheet.png')
        page.locator('.fab-dice').click()
        page.wait_for_selector('#dice-roller-screen', state='visible')

        # 3. Roll Genesys dice
        page.locator('.dice-button:has-text("Biegłości")').click()
        page.locator('.dice-button:has-text("Wyzwania")').click()
        page.locator('.roll-button').click()
        page.screenshot(path='jules-scratch/verification/03_dice_roll_result.png')
        page.locator('#dice-roller-screen .fa-times').click()

        # 4. Edit the character
        page.wait_for_selector('#character-sheet-screen', state='visible')
        page.locator('.fab-edit').click()
        page.wait_for_selector('#create-character-screen', state='visible')
        page.locator('#name').fill('Final Test - Edited')
        page.locator('#create-character-form button[type="submit"]').click()
        page.wait_for_selector('#character-sheet-screen', state='visible')
        page.screenshot(path='jules-scratch/verification/04_sheet_after_edit.png')

        # 5. Delete the character
        page.locator('.fab-delete').click()
        page.wait_for_selector('#character-list-screen', state='visible')
        page.screenshot(path='jules-scratch/verification/05_list_after_delete.png')

        browser.close()

if __name__ == '__main__':
    run()
