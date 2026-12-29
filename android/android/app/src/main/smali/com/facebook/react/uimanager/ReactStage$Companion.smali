.class public final Lcom/facebook/react/uimanager/ReactStage$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/uimanager/ReactStage;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# static fields
.field static final synthetic $$INSTANCE:Lcom/facebook/react/uimanager/ReactStage$Companion;

.field public static final BRIDGE_DID_LOAD:I = 0x1

.field public static final MODULE_DID_LOAD:I = 0x2

.field public static final ON_ATTACH_TO_INSTANCE:I = 0x65

.field public static final SURFACE_DID_INITIALIZE:I = 0x0

.field public static final SURFACE_DID_INITIAL_LAYOUT:I = 0x5

.field public static final SURFACE_DID_INITIAL_MOUNTING:I = 0x6

.field public static final SURFACE_DID_INITIAL_RENDERING:I = 0x4

.field public static final SURFACE_DID_RUN:I = 0x3

.field public static final SURFACE_DID_STOP:I = 0x7


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/ReactStage$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/uimanager/ReactStage$Companion;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/uimanager/ReactStage$Companion;->$$INSTANCE:Lcom/facebook/react/uimanager/ReactStage$Companion;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method
