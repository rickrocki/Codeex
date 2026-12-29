.class public final synthetic Lcom/facebook/react/devsupport/inspector/a;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;

.field public final synthetic X:I

.field public final synthetic Y:I

.field public final synthetic Z:J

.field public final synthetic a0:J

.field public final synthetic b0:J


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;IIJJJ)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/devsupport/inspector/a;->W:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;

    .line 5
    .line 6
    iput p2, p0, Lcom/facebook/react/devsupport/inspector/a;->X:I

    .line 7
    .line 8
    iput p3, p0, Lcom/facebook/react/devsupport/inspector/a;->Y:I

    .line 9
    .line 10
    iput-wide p4, p0, Lcom/facebook/react/devsupport/inspector/a;->Z:J

    .line 11
    .line 12
    iput-wide p6, p0, Lcom/facebook/react/devsupport/inspector/a;->a0:J

    .line 13
    .line 14
    iput-wide p8, p0, Lcom/facebook/react/devsupport/inspector/a;->b0:J

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 10

    .line 1
    iget-wide v7, p0, Lcom/facebook/react/devsupport/inspector/a;->b0:J

    .line 2
    .line 3
    move-object v9, p1

    .line 4
    check-cast v9, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 5
    .line 6
    iget-object v0, p0, Lcom/facebook/react/devsupport/inspector/a;->W:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;

    .line 7
    .line 8
    iget v1, p0, Lcom/facebook/react/devsupport/inspector/a;->X:I

    .line 9
    .line 10
    iget v2, p0, Lcom/facebook/react/devsupport/inspector/a;->Y:I

    .line 11
    .line 12
    iget-wide v3, p0, Lcom/facebook/react/devsupport/inspector/a;->Z:J

    .line 13
    .line 14
    iget-wide v5, p0, Lcom/facebook/react/devsupport/inspector/a;->a0:J

    .line 15
    .line 16
    invoke-static/range {v0 .. v9}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;->a(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;IIJJJLcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;)Ln13;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method
