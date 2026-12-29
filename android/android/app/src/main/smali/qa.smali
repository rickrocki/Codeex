.class public final Lqa;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lmh0;


# instance fields
.field public final synthetic W:I

.field public final synthetic X:Lkq0;


# direct methods
.method public constructor <init>(Lkq0;I)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lqa;->X:Lkq0;

    .line 5
    .line 6
    iput p2, p0, Lqa;->W:I

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final getDrawable()Landroid/graphics/drawable/Drawable;
    .locals 1

    .line 1
    iget-object v0, p0, Lqa;->X:Lkq0;

    .line 2
    .line 3
    iget p0, p0, Lqa;->W:I

    .line 4
    .line 5
    invoke-virtual {v0, p0}, Lkq0;->c(I)Landroid/graphics/drawable/Drawable;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;
    .locals 1

    .line 1
    iget-object v0, p0, Lqa;->X:Lkq0;

    .line 2
    .line 3
    iget p0, p0, Lqa;->W:I

    .line 4
    .line 5
    invoke-virtual {v0, p1, p0}, Lkq0;->d(Landroid/graphics/drawable/Drawable;I)Landroid/graphics/drawable/Drawable;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method
