.class final synthetic Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt$applySelectionHandleTint$handles$5;
.super Lrz0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt;->applySelectionHandleTint(Landroid/widget/TextView;I)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1018
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lrz0;",
        "Lkotlin/jvm/functions/Function1;"
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt$applySelectionHandleTint$handles$5;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt$applySelectionHandleTint$handles$5;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt$applySelectionHandleTint$handles$5;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt$applySelectionHandleTint$handles$5;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt$applySelectionHandleTint$handles$5;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 6

    .line 1
    const-string v4, "getTextSelectHandleRight()Landroid/graphics/drawable/Drawable;"

    .line 2
    .line 3
    const/4 v5, 0x0

    .line 4
    const/4 v1, 0x1

    .line 5
    const-class v2, Landroid/widget/TextView;

    .line 6
    .line 7
    const-string v3, "getTextSelectHandleRight"

    .line 8
    .line 9
    move-object v0, p0

    .line 10
    invoke-direct/range {v0 .. v5}, Lrz0;-><init>(ILjava/lang/Class;Ljava/lang/String;Ljava/lang/String;I)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final invoke(Landroid/widget/TextView;)Landroid/graphics/drawable/Drawable;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p1}, Ltp1;->w(Landroid/widget/TextView;)Landroid/graphics/drawable/Drawable;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 9
    check-cast p1, Landroid/widget/TextView;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt$applySelectionHandleTint$handles$5;->invoke(Landroid/widget/TextView;)Landroid/graphics/drawable/Drawable;

    move-result-object p0

    return-object p0
.end method
