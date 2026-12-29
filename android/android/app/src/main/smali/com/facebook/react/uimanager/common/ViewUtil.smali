.class public final Lcom/facebook/react/uimanager/common/ViewUtil;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/facebook/react/uimanager/common/ViewUtil;

.field public static final NO_SURFACE_ID:I = -0x1


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/common/ViewUtil;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/uimanager/common/ViewUtil;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/uimanager/common/ViewUtil;->INSTANCE:Lcom/facebook/react/uimanager/common/ViewUtil;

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

.method public static final getUIManagerType(I)I
    .locals 0

    .line 7
    const/4 p0, 0x2

    return p0
.end method

.method public static final getUIManagerType(II)I
    .locals 0

    .line 6
    const/4 p0, 0x2

    return p0
.end method

.method public static final getUIManagerType(Landroid/view/View;)I
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x2

    .line 5
    return p0
.end method

.method public static final isRootTag(I)Z
    .locals 1

    .line 1
    rem-int/lit8 p0, p0, 0xa

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    if-ne p0, v0, :cond_0

    .line 5
    .line 6
    return v0

    .line 7
    :cond_0
    const/4 p0, 0x0

    .line 8
    return p0
.end method
