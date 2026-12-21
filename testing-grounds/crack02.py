# Imports
from string import ascii_letters
from time import perf_counter


'''
DESCRIPTION: 
This script generates all possible combinations of four-digit numbers using the digits 0-9. 
It uses nested loops to iterate through each digit and prints each combination in the format "ijkl", 
where i, j, k, and l are the digits from 0 to 9. Demod to see HOW long it would take to generate all 
combinations of four-digit numbers. 

HOW TO RUN (Windows): 
py crack01.py

'''

# To Run:
start_time = perf_counter()

for i in ascii_letters:
    for j in ascii_letters:
        for k in ascii_letters:
            for l in ascii_letters:
                print(f"{i}{j}{k}{l}")

runtime = perf_counter() - start_time
print(f"\nRuntime: {runtime:.4f} seconds")
