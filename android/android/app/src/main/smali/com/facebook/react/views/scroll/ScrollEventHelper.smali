.class public final Lcom/facebook/react/views/scroll/ScrollEventHelper;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final CONTENT_HEIGHT_INDEX:I = 0x3

.field public static final CONTENT_OFFSET_X_INDEX:I = 0x0

.field public static final CONTENT_OFFSET_Y_INDEX:I = 0x1

.field public static final CONTENT_WIDTH_INDEX:I = 0x2

.field public static final FIELDS:I = 0x9

.field public static final INSTANCE:Lcom/facebook/react/views/scroll/ScrollEventHelper;

.field public static final LAYOUT_HEIGHT_INDEX:I = 0x5

.field public static final LAYOUT_WIDTH_INDEX:I = 0x4

.field public static final TIMESTAMP_INDEX:I = 0x8

.field public static final VELOCITY_X_INDEX:I = 0x6

.field public static final VELOCITY_Y_INDEX:I = 0x7


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/scroll/ScrollEventHelper;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/scroll/ScrollEventHelper;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/views/scroll/ScrollEventHelper;->INSTANCE:Lcom/facebook/react/views/scroll/ScrollEventHelper;

    .line 7
    .line 8
    invoke-static {}, Lcom/facebook/react/bridge/ReactNativeJNISoLoader;->staticInit()V

    .line 9
    .line 10
    .line 11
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

.method public static final native nativeCreateScrollPayload([DIZ)Lcom/facebook/react/bridge/WritableNativeMap;
.end method
