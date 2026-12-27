CXX ?= g++
FLAGS = -O3 -march=native -std=c++20 -Wall -Wextra -Wno-misleading-indentation
all: build/compare build/balance build/rules_test
build/%: sim/%.cpp sim/*.hpp
	@mkdir -p build
	$(CXX) $(FLAGS) -o $@ $< -lpthread
.PHONY: all
