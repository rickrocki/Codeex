.class public interface abstract annotation Lcom/oblador/keychain/KeychainModule$AuthPromptOptions;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/annotation/Annotation;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/oblador/keychain/KeychainModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x2609
    name = "AuthPromptOptions"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/oblador/keychain/KeychainModule$AuthPromptOptions$Companion;
    }
.end annotation

.annotation runtime Ljava/lang/annotation/Retention;
    value = .enum Ljava/lang/annotation/RetentionPolicy;->RUNTIME:Ljava/lang/annotation/RetentionPolicy;
.end annotation


# static fields
.field public static final CANCEL:Ljava/lang/String; = "cancel"

.field public static final Companion:Lcom/oblador/keychain/KeychainModule$AuthPromptOptions$Companion;

.field public static final DESCRIPTION:Ljava/lang/String; = "description"

.field public static final SUBTITLE:Ljava/lang/String; = "subtitle"

.field public static final TITLE:Ljava/lang/String; = "title"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lcom/oblador/keychain/KeychainModule$AuthPromptOptions$Companion;->$$INSTANCE:Lcom/oblador/keychain/KeychainModule$AuthPromptOptions$Companion;

    .line 2
    .line 3
    sput-object v0, Lcom/oblador/keychain/KeychainModule$AuthPromptOptions;->Companion:Lcom/oblador/keychain/KeychainModule$AuthPromptOptions$Companion;

    .line 4
    .line 5
    return-void
.end method
