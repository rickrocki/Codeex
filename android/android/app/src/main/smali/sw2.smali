.class public final synthetic Lsw2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/PixelCopy$OnPixelCopyFinishedListener;


# instance fields
.field public final synthetic a:Lcom/dsh/mobile/ThemeRevealModule;

.field public final synthetic b:Landroid/view/ViewGroup;

.field public final synthetic c:Landroid/graphics/Bitmap;

.field public final synthetic d:F

.field public final synthetic e:F

.field public final synthetic f:Lcom/facebook/react/bridge/Promise;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/ThemeRevealModule;Landroid/view/ViewGroup;Landroid/graphics/Bitmap;FFLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lsw2;->a:Lcom/dsh/mobile/ThemeRevealModule;

    .line 5
    .line 6
    iput-object p2, p0, Lsw2;->b:Landroid/view/ViewGroup;

    .line 7
    .line 8
    iput-object p3, p0, Lsw2;->c:Landroid/graphics/Bitmap;

    .line 9
    .line 10
    iput p4, p0, Lsw2;->d:F

    .line 11
    .line 12
    iput p5, p0, Lsw2;->e:F

    .line 13
    .line 14
    iput-object p6, p0, Lsw2;->f:Lcom/facebook/react/bridge/Promise;

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final onPixelCopyFinished(I)V
    .locals 7

    .line 1
    iget v4, p0, Lsw2;->e:F

    .line 2
    .line 3
    iget-object v5, p0, Lsw2;->f:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    iget-object v0, p0, Lsw2;->a:Lcom/dsh/mobile/ThemeRevealModule;

    .line 6
    .line 7
    iget-object v1, p0, Lsw2;->b:Landroid/view/ViewGroup;

    .line 8
    .line 9
    iget-object v2, p0, Lsw2;->c:Landroid/graphics/Bitmap;

    .line 10
    .line 11
    iget v3, p0, Lsw2;->d:F

    .line 12
    .line 13
    move v6, p1

    .line 14
    invoke-static/range {v0 .. v6}, Lcom/dsh/mobile/ThemeRevealModule;->a(Lcom/dsh/mobile/ThemeRevealModule;Landroid/view/ViewGroup;Landroid/graphics/Bitmap;FFLcom/facebook/react/bridge/Promise;I)V

    .line 15
    .line 16
    .line 17
    return-void
.end method
