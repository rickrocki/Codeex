.class public interface abstract annotation Lcom/oblador/keychain/KeychainModule$Errors;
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
    name = "Errors"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/oblador/keychain/KeychainModule$Errors$Companion;
    }
.end annotation

.annotation runtime Ljava/lang/annotation/Retention;
    value = .enum Ljava/lang/annotation/RetentionPolicy;->RUNTIME:Ljava/lang/annotation/RetentionPolicy;
.end annotation


# static fields
.field public static final Companion:Lcom/oblador/keychain/KeychainModule$Errors$Companion;

.field public static final E_AUTH_CANCELED:Ljava/lang/String; = "E_AUTH_CANCELED"

.field public static final E_AUTH_ERROR:Ljava/lang/String; = "E_AUTH_ERROR"

.field public static final E_AUTH_INVALIDATED:Ljava/lang/String; = "E_AUTH_INVALIDATED"

.field public static final E_BIOMETRIC_LOCKOUT:Ljava/lang/String; = "E_BIOMETRIC_LOCKOUT"

.field public static final E_BIOMETRIC_LOCKOUT_PERMANENT:Ljava/lang/String; = "E_BIOMETRIC_LOCKOUT_PERMANENT"

.field public static final E_BIOMETRIC_NOT_ENROLLED:Ljava/lang/String; = "E_BIOMETRIC_NOT_ENROLLED"

.field public static final E_BIOMETRIC_TEMPORARILY_UNAVAILABLE:Ljava/lang/String; = "E_BIOMETRIC_TEMPORARILY_UNAVAILABLE"

.field public static final E_BIOMETRIC_TIMEOUT:Ljava/lang/String; = "E_BIOMETRIC_TIMEOUT"

.field public static final E_BIOMETRIC_UNAVAILABLE:Ljava/lang/String; = "E_BIOMETRIC_UNAVAILABLE"

.field public static final E_BIOMETRIC_VENDOR_ERROR:Ljava/lang/String; = "E_BIOMETRIC_VENDOR_ERROR"

.field public static final E_INTERNAL_ERROR:Ljava/lang/String; = "E_INTERNAL_ERROR"

.field public static final E_INVALID_PARAMETERS:Ljava/lang/String; = "E_INVALID_PARAMETERS"

.field public static final E_PASSCODE_NOT_SET:Ljava/lang/String; = "E_PASSCODE_NOT_SET"

.field public static final E_STORAGE_ACCESS_ERROR:Ljava/lang/String; = "E_STORAGE_ACCESS_ERROR"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lcom/oblador/keychain/KeychainModule$Errors$Companion;->$$INSTANCE:Lcom/oblador/keychain/KeychainModule$Errors$Companion;

    .line 2
    .line 3
    sput-object v0, Lcom/oblador/keychain/KeychainModule$Errors;->Companion:Lcom/oblador/keychain/KeychainModule$Errors$Companion;

    .line 4
    .line 5
    return-void
.end method
