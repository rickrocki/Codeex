.class public final Lcom/facebook/react/views/debuggingoverlay/TraceUpdate;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final color:I

.field private final id:I

.field private final rectangle:Landroid/graphics/RectF;


# direct methods
.method public constructor <init>(ILandroid/graphics/RectF;I)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput p1, p0, Lcom/facebook/react/views/debuggingoverlay/TraceUpdate;->id:I

    .line 8
    .line 9
    iput-object p2, p0, Lcom/facebook/react/views/debuggingoverlay/TraceUpdate;->rectangle:Landroid/graphics/RectF;

    .line 10
    .line 11
    iput p3, p0, Lcom/facebook/react/views/debuggingoverlay/TraceUpdate;->color:I

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final getColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/debuggingoverlay/TraceUpdate;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public final getId()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/debuggingoverlay/TraceUpdate;->id:I

    .line 2
    .line 3
    return p0
.end method

.method public final getRectangle()Landroid/graphics/RectF;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/debuggingoverlay/TraceUpdate;->rectangle:Landroid/graphics/RectF;

    .line 2
    .line 3
    return-object p0
.end method
