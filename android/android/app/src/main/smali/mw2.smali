.class public final synthetic Lmw2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:Landroid/text/Spannable;

.field public final synthetic X:Z

.field public final synthetic Y:I

.field public final synthetic Z:I

.field public final synthetic a0:I

.field public final synthetic b0:I

.field public final synthetic c0:Landroid/text/Layout$Alignment;

.field public final synthetic d0:I

.field public final synthetic e0:Landroid/text/TextUtils$TruncateAt;

.field public final synthetic f0:I

.field public final synthetic g0:Landroid/text/TextPaint;

.field public final synthetic h0:Z


# direct methods
.method public synthetic constructor <init>(Landroid/text/Spannable;ZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;Z)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lmw2;->W:Landroid/text/Spannable;

    .line 5
    .line 6
    iput-boolean p2, p0, Lmw2;->X:Z

    .line 7
    .line 8
    iput p3, p0, Lmw2;->Y:I

    .line 9
    .line 10
    iput p4, p0, Lmw2;->Z:I

    .line 11
    .line 12
    iput p5, p0, Lmw2;->a0:I

    .line 13
    .line 14
    iput p6, p0, Lmw2;->b0:I

    .line 15
    .line 16
    iput-object p7, p0, Lmw2;->c0:Landroid/text/Layout$Alignment;

    .line 17
    .line 18
    iput p8, p0, Lmw2;->d0:I

    .line 19
    .line 20
    iput-object p9, p0, Lmw2;->e0:Landroid/text/TextUtils$TruncateAt;

    .line 21
    .line 22
    iput p10, p0, Lmw2;->f0:I

    .line 23
    .line 24
    iput-object p11, p0, Lmw2;->g0:Landroid/text/TextPaint;

    .line 25
    .line 26
    iput-boolean p12, p0, Lmw2;->h0:Z

    .line 27
    .line 28
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 13

    .line 1
    check-cast p1, Ljava/lang/Integer;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 4
    .line 5
    .line 6
    move-result v12

    .line 7
    iget-object v0, p0, Lmw2;->W:Landroid/text/Spannable;

    .line 8
    .line 9
    iget-boolean v1, p0, Lmw2;->X:Z

    .line 10
    .line 11
    iget v2, p0, Lmw2;->Y:I

    .line 12
    .line 13
    iget v3, p0, Lmw2;->Z:I

    .line 14
    .line 15
    iget v4, p0, Lmw2;->a0:I

    .line 16
    .line 17
    iget v5, p0, Lmw2;->b0:I

    .line 18
    .line 19
    iget-object v6, p0, Lmw2;->c0:Landroid/text/Layout$Alignment;

    .line 20
    .line 21
    iget v7, p0, Lmw2;->d0:I

    .line 22
    .line 23
    iget-object v8, p0, Lmw2;->e0:Landroid/text/TextUtils$TruncateAt;

    .line 24
    .line 25
    iget v9, p0, Lmw2;->f0:I

    .line 26
    .line 27
    iget-object v10, p0, Lmw2;->g0:Landroid/text/TextPaint;

    .line 28
    .line 29
    iget-boolean v11, p0, Lmw2;->h0:Z

    .line 30
    .line 31
    invoke-static/range {v0 .. v12}, Lcom/facebook/react/views/text/TextLayoutManager;->d(Landroid/text/Spannable;ZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;ZI)Landroid/text/Layout;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    return-object p0
.end method
