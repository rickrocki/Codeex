.class public final synthetic Lv73;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/PixelCopy$OnPixelCopyFinishedListener;


# instance fields
.field public final synthetic a:I

.field public final synthetic b:I

.field public final synthetic c:Landroid/graphics/Bitmap;

.field public final synthetic d:I

.field public final synthetic e:I

.field public final synthetic f:Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;

.field public final synthetic g:I

.field public final synthetic h:Landroid/view/View;


# direct methods
.method public synthetic constructor <init>(IILandroid/graphics/Bitmap;IILcom/facebook/react/fabric/ViewTransitionSnapshotManager;ILandroid/view/View;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lv73;->a:I

    .line 5
    .line 6
    iput p2, p0, Lv73;->b:I

    .line 7
    .line 8
    iput-object p3, p0, Lv73;->c:Landroid/graphics/Bitmap;

    .line 9
    .line 10
    iput p4, p0, Lv73;->d:I

    .line 11
    .line 12
    iput p5, p0, Lv73;->e:I

    .line 13
    .line 14
    iput-object p6, p0, Lv73;->f:Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;

    .line 15
    .line 16
    iput p7, p0, Lv73;->g:I

    .line 17
    .line 18
    iput-object p8, p0, Lv73;->h:Landroid/view/View;

    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final onPixelCopyFinished(I)V
    .locals 9

    .line 1
    iget v6, p0, Lv73;->g:I

    .line 2
    .line 3
    iget-object v7, p0, Lv73;->h:Landroid/view/View;

    .line 4
    .line 5
    iget v0, p0, Lv73;->a:I

    .line 6
    .line 7
    iget v1, p0, Lv73;->b:I

    .line 8
    .line 9
    iget-object v2, p0, Lv73;->c:Landroid/graphics/Bitmap;

    .line 10
    .line 11
    iget v3, p0, Lv73;->d:I

    .line 12
    .line 13
    iget v4, p0, Lv73;->e:I

    .line 14
    .line 15
    iget-object v5, p0, Lv73;->f:Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;

    .line 16
    .line 17
    move v8, p1

    .line 18
    invoke-static/range {v0 .. v8}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->c(IILandroid/graphics/Bitmap;IILcom/facebook/react/fabric/ViewTransitionSnapshotManager;ILandroid/view/View;I)V

    .line 19
    .line 20
    .line 21
    return-void
.end method
