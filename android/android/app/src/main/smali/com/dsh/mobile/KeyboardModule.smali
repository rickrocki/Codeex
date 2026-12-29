.class public final Lcom/dsh/mobile/KeyboardModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/KeyboardModule$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/KeyboardModule$Companion;

.field private static final EVENT_NAME:Ljava/lang/String; = "DSHKeyboardKey"

.field private static volatile bridge:Lcom/facebook/react/bridge/ReactApplicationContext;

.field private static volatile capture:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/KeyboardModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/KeyboardModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/KeyboardModule;->Companion:Lcom/dsh/mobile/KeyboardModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    sput-object p1, Lcom/dsh/mobile/KeyboardModule;->bridge:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    return-void
.end method

.method public static final synthetic access$getBridge$cp()Lcom/facebook/react/bridge/ReactApplicationContext;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/KeyboardModule;->bridge:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getCapture$cp()Z
    .locals 1

    .line 1
    sget-boolean v0, Lcom/dsh/mobile/KeyboardModule;->capture:Z

    .line 2
    .line 3
    return v0
.end method


# virtual methods
.method public final addListener(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHKeyboard"

    .line 2
    .line 3
    return-object p0
.end method

.method public final removeListener(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final setCapture(Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    sput-boolean p1, Lcom/dsh/mobile/KeyboardModule;->capture:Z

    .line 2
    .line 3
    return-void
.end method
