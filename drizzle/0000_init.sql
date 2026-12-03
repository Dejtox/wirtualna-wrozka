CREATE TABLE `favorites` (
	`user_id` text NOT NULL,
	`card_id` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	PRIMARY KEY(`user_id`, `card_id`),
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `horoscopes` (
	`id` text PRIMARY KEY NOT NULL,
	`sign` text NOT NULL,
	`day` text NOT NULL,
	`locale` text NOT NULL,
	`content` text NOT NULL,
	`source` text DEFAULT 'template' NOT NULL,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `horoscopes_sign_day_locale_idx` ON `horoscopes` (`sign`,`day`,`locale`);--> statement-breakpoint
CREATE TABLE `readings` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`kind` text NOT NULL,
	`question` text,
	`result` text NOT NULL,
	`interpretation` text,
	`interpretation_source` text DEFAULT 'template' NOT NULL,
	`locale` text DEFAULT 'pl' NOT NULL,
	`day` text NOT NULL,
	`note` text,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `readings_user_day_idx` ON `readings` (`user_id`,`day`);--> statement-breakpoint
CREATE INDEX `readings_user_created_idx` ON `readings` (`user_id`,`created_at`);--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`name` text,
	`password_hash` text,
	`image` text,
	`zodiac_sign` text,
	`birth_date` text,
	`locale` text DEFAULT 'pl' NOT NULL,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);