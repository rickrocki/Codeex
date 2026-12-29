.class public final synthetic Ldy0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/PixelCopy$OnPixelCopyFinishedListener;


# instance fields
.field public final synthetic a:Lkotlin/jvm/functions/Function1;

.field public final synthetic b:Landroid/graphics/Bitmap;

.field public final synthetic c:I

.field public final synthetic d:I

.field public final synthetic e:J

.field public final synthetic f:J

.field public final synthetic g:J


# direct methods
.method public synthetic constructor <init>(Lkotlin/jvm/functions/Function1;Landroid/graphics/Bitmap;IIJJJ)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ldy0;->a:Lkotlin/jvm/functions/Function1;

    .line 5
    .line 6
    iput-object p2, p0, Ldy0;->b:Landroid/graphics/Bitmap;

    .line 7
    .line 8
    iput p3, p0, Ldy0;->c:I

    .line 9
    .line 10
    iput p4, p0, Ldy0;->d:I

    .line 11
    .line 12
    iput-wide p5, p0, Ldy0;->e:J

    .line 13
    .line 14
    iput-wide p7, p0, Ldy0;->f:J

    .line 15
    .line 16
    iput-wide p9, p0, Ldy0;->g:J

    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public final onPixelCopyFinished(I)V
    .locals 11

    .line 1
    iget-wide v6, p0, Ldy0;->f:J

    .line 2
    .line 3
    iget-wide v8, p0, Ldy0;->g:J

    .line 4
    .line 5
    iget-object v0, p0, Ldy0;->a:Lkotlin/jvm/functions/Function1;

    .line 6
    .line 7
    iget-object v1, p0, Ldy0;->b:Landroid/graphics/Bitmap;

    .line 8
    .line 9
    iget v2, p0, Ldy0;->c:I

    .line 10
    .line 11
    iget v3, p0, Ldy0;->d:I

    .line 12
    .line 13
    iget-wide v4, p0, Ldy0;->e:J

    .line 14
    .line 15
    move v10, p1

    .line 16
    invoke-static/range {v0 .. v10}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;->b(Lkotlin/jvm/functions/Function1;Landroid/graphics/Bitmap;IIJJJI)V

    .line 17
    .line 18
    .line 19
    return-void
.end method
