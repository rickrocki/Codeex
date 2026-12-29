.class public interface abstract annotation Lcom/oblador/keychain/KeychainModule$AccessControl;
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
    name = "AccessControl"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/oblador/keychain/KeychainModule$AccessControl$Companion;
    }
.end annotation

.annotation runtime Ljava/lang/annotation/Retention;
    value = .enum Ljava/lang/annotation/RetentionPolicy;->RUNTIME:Ljava/lang/annotation/RetentionPolicy;
.end annotation


# static fields
.field public static final APPLICATION_PASSWORD:Ljava/lang/String; = "ApplicationPassword"

.field public static final BIOMETRY_ANY:Ljava/lang/String; = "BiometryAny"

.field public static final BIOMETRY_ANY_OR_DEVICE_PASSCODE:Ljava/lang/String; = "BiometryAnyOrDevicePasscode"

.field public static final BIOMETRY_CURRENT_SET:Ljava/lang/String; = "BiometryCurrentSet"

.field public static final BIOMETRY_CURRENT_SET_OR_DEVICE_PASSCODE:Ljava/lang/String; = "BiometryCurrentSetOrDevicePasscode"

.field public static final Companion:Lcom/oblador/keychain/KeychainModule$AccessControl$Companion;

.field public static final DEVICE_PASSCODE:Ljava/lang/String; = "DevicePasscode"

.field public static final NONE:Ljava/lang/String; = "None"

.field public static final USER_PRESENCE:Ljava/lang/String; = "UserPresence"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lcom/oblador/keychain/KeychainModule$AccessControl$Companion;->$$INSTANCE:Lcom/oblador/keychain/KeychainModule$AccessControl$Companion;

    .line 2
    .line 3
    sput-object v0, Lcom/oblador/keychain/KeychainModule$AccessControl;->Companion:Lcom/oblador/keychain/KeychainModule$AccessControl$Companion;

    .line 4
    .line 5
    return-void
.end method
